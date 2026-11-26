import "server-only";

import { prisma } from "@/lib/db";
import { getStudentEnrollments, type StudentEnrollmentRecord } from "@/lib/server/enrollments";

export type LearnerLesson = {
  id: string;
  title: string;
  href: string;
  completed: boolean;
};

export type LearnerModule = {
  id: string;
  title: string;
  lessons: LearnerLesson[];
};

export type LearnerAssessment = {
  id: string;
  title: string;
  lessonTitle: string;
  href: string;
  state: "not-started" | "in-progress" | "passed" | "not-passed";
  score: number | null;
};

export type LearnerCertificate = {
  id: string;
  certificateNumber: string;
  courseTitle: string;
  revoked: boolean;
};

export type LearnerCapstone = {
  status: string;
  repoNote: string;
};

export type LearnerFeedback = {
  id: string;
  body: string;
  authorName: string;
  when: string;
};

export type LearnerCalendarItem = {
  id: string;
  title: string;
  when: string;
  place: string;
  attendance: string;
};

export type LearnerWeek = {
  label: string;
  body: string;
};

export type LearnerProgramme = {
  title: string;
  slug: string;
  status: string;
  progressPercent: number;
  completedLessons: number;
  totalLessons: number;
};

export type LearnerWorkspace = {
  programme: LearnerProgramme | null;
  modules: LearnerModule[];
  assessments: LearnerAssessment[];
  certificates: LearnerCertificate[];
  capstone: LearnerCapstone | null;
  feedback: LearnerFeedback[];
  calendar: LearnerCalendarItem[];
  week: LearnerWeek | null;
};

const emptyWorkspace: LearnerWorkspace = {
  programme: null,
  modules: [],
  assessments: [],
  certificates: [],
  capstone: null,
  feedback: [],
  calendar: [],
  week: null,
};

const capstoneLabel = {
  PLAN: "Plan",
  IN_DEVELOPMENT: "In development",
  UNDER_REVIEW: "Under review",
  COMPLETE: "Complete",
} as const;

function formatWhen(start: Date, end: Date) {
  const zone = "Africa/Johannesburg";
  const date = new Intl.DateTimeFormat("en-ZA", { timeZone: zone, day: "numeric", month: "short", year: "numeric" }).format(start);
  const time = new Intl.DateTimeFormat("en-ZA", { timeZone: zone, hour: "2-digit", minute: "2-digit", hour12: false });
  return `${date}, ${time.format(start)}–${time.format(end)}`;
}

function formatDay(value: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-ZA", { timeZone, day: "numeric", month: "short", year: "numeric" }).format(value);
}

export async function getLearnerWorkspace(userId: string): Promise<LearnerWorkspace> {
  const [enrollments, certificates] = await Promise.all([
    getStudentEnrollments(userId),
    prisma.certificate.findMany({
      where: { userId },
      orderBy: { issuedAt: "desc" },
      select: {
        id: true,
        certificateNumber: true,
        revokedAt: true,
        course: { select: { title: true } },
      },
    }),
  ]);

  const awards = certificates.map((award) => ({
    id: award.id,
    certificateNumber: award.certificateNumber,
    courseTitle: award.course.title,
    revoked: Boolean(award.revokedAt),
  }));

  if (enrollments.length === 0) {
    return { ...emptyWorkspace, certificates: awards };
  }

  const current = await chooseProgramme(userId, enrollments);
  const courseIds = enrollments.map((item) => item.course.id);
  const [capstone, weeklyPlan, sessions] = await Promise.all([
    prisma.capstone.findUnique({
      where: { enrollmentId: current.id },
      select: {
        status: true,
        repoNote: true,
        feedback: {
          orderBy: { createdAt: "asc" },
          select: { id: true, body: true, createdAt: true, author: { select: { name: true } } },
        },
      },
    }),
    prisma.weeklyPlan.findUnique({
      where: { enrollmentId: current.id },
      select: { weekOf: true, body: true },
    }),
    prisma.liveSession.findMany({
      where: { courseId: { in: courseIds } },
      orderBy: { startsAt: "asc" },
      take: 12,
      select: {
        id: true,
        title: true,
        startsAt: true,
        endsAt: true,
        place: true,
        course: { select: { title: true } },
        attendance: { where: { userId }, select: { present: true } },
      },
    }),
  ]);
  const modules = await prisma.module.findMany({
    where: { courseId: current.course.id },
    orderBy: { sortOrder: "asc" },
    select: {
      id: true,
      title: true,
      lessons: {
        where: { published: true },
        orderBy: { sortOrder: "asc" },
        select: {
          id: true,
          title: true,
          progress: {
            where: { userId },
            select: { completed: true },
          },
          quiz: {
            select: {
              id: true,
              title: true,
              attempts: {
                where: { userId },
                orderBy: { startedAt: "desc" },
                take: 1,
                select: { score: true, passed: true, completedAt: true },
              },
            },
          },
        },
      },
    },
  });

  const lessonHref = (lessonId: string) => `/student/courses/${current.course.slug}/lessons/${lessonId}`;
  const mappedModules: LearnerModule[] = modules.map((module) => ({
    id: module.id,
    title: module.title,
    lessons: module.lessons.map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      href: lessonHref(lesson.id),
      completed: lesson.progress.some((item) => item.completed),
    })),
  }));

  const assessments: LearnerAssessment[] = modules.flatMap((module) =>
    module.lessons.flatMap((lesson) => {
      if (!lesson.quiz) return [];
      const attempt = lesson.quiz.attempts[0];
      let state: LearnerAssessment["state"] = "not-started";
      if (attempt?.passed === true) state = "passed";
      else if (attempt?.passed === false) state = "not-passed";
      else if (attempt && !attempt.completedAt) state = "in-progress";
      else if (attempt) state = "not-passed";
      return [
        {
          id: lesson.quiz.id,
          title: lesson.quiz.title,
          lessonTitle: lesson.title,
          href: lessonHref(lesson.id),
          state,
          score: attempt?.score ?? null,
        },
      ];
    }),
  );

  return {
    programme: {
      title: current.course.title,
      slug: current.course.slug,
      status: current.status === "COMPLETED" ? "Completed" : "In progress",
      progressPercent: current.progressPercent,
      completedLessons: current.completedLessons,
      totalLessons: current.totalLessons,
    },
    modules: mappedModules,
    assessments,
    certificates: awards,
    capstone: capstone
      ? { status: capstoneLabel[capstone.status], repoNote: capstone.repoNote }
      : null,
    feedback: capstone
      ? capstone.feedback.map((item) => ({
          id: item.id,
          body: item.body,
          authorName: item.author.name,
          when: formatDay(item.createdAt, "Africa/Johannesburg"),
        }))
      : [],
    calendar: sessions.map((item) => ({
      id: item.id,
      title: item.title,
      when: `${formatWhen(item.startsAt, item.endsAt)} · ${item.course.title}`,
      place: item.place,
      attendance: item.attendance[0] ? (item.attendance[0].present ? "Present" : "Absent") : "Not marked",
    })),
    week: weeklyPlan
      ? { label: `Week of ${formatDay(weeklyPlan.weekOf, "UTC")}`, body: weeklyPlan.body }
      : null,
  };
}

async function chooseProgramme(userId: string, enrollments: StudentEnrollmentRecord[]) {
  const courseIds = enrollments.map((item) => item.course.id);
  const latest = await prisma.lessonProgress.findFirst({
    where: {
      userId,
      lesson: { module: { courseId: { in: courseIds } } },
    },
    orderBy: { lastAccessedAt: "desc" },
    select: { lesson: { select: { module: { select: { courseId: true } } } } },
  });
  const courseId = latest?.lesson.module.courseId;
  return (
    enrollments.find((item) => item.course.id === courseId) ??
    enrollments.find((item) => item.status === "ACTIVE") ??
    enrollments[0]
  );
}

export const learnerDemo: LearnerWorkspace = {
  programme: {
    title: "Full-stack development",
    slug: "full-stack-development",
    status: "In progress",
    progressPercent: 42,
    completedLessons: 5,
    totalLessons: 12,
  },
  modules: [
    {
      id: "demo-interface",
      title: "Interface",
      lessons: [
        { id: "demo-1", title: "Components and forms", href: "/training/full-stack-development", completed: true },
        { id: "demo-2", title: "Loading and error states", href: "/training/full-stack-development", completed: true },
      ],
    },
    {
      id: "demo-api",
      title: "API and data",
      lessons: [
        { id: "demo-3", title: "Request handling", href: "/training/full-stack-development", completed: false },
        { id: "demo-4", title: "A relational model", href: "/training/full-stack-development", completed: false },
      ],
    },
  ],
  assessments: [
    {
      id: "demo-quiz",
      title: "Interface check",
      lessonTitle: "Loading and error states",
      href: "/training/full-stack-development",
      state: "passed",
      score: 80,
    },
    {
      id: "demo-quiz-2",
      title: "API check",
      lessonTitle: "Request handling",
      href: "/training/full-stack-development",
      state: "not-started",
      score: null,
    },
  ],
  certificates: [],
  capstone: {
    status: "In development",
    repoNote: "Private repository noted for this sample only. It is not a learner repository.",
  },
  feedback: [
    {
      id: "demo-feedback",
      body: "Sample note on the interface work. This is not feedback on your project.",
      authorName: "Sample mentor",
      when: "23 Nov 2026",
    },
  ],
  calendar: [
    {
      id: "demo-session",
      title: "Interface review",
      when: "24 Nov 2026, 09:00–10:00 · Full-stack development",
      place: "Online",
      attendance: "Not marked",
    },
  ],
  week: {
    label: "Week of 23 Nov 2026",
    body: "Finish the interface exercises and start the API task.",
  },
};
