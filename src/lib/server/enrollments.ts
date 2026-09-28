import "server-only";

import type { EnrollmentStatus } from "@prisma/client";
import { prisma } from "@/lib/db";

const visibleStatuses: EnrollmentStatus[] = ["ACTIVE", "COMPLETED"];

const enrollmentCourseInclude = {
  course: {
    include: {
      category: true,
    },
  },
} as const;

export type StudentEnrollmentRecord = {
  id: string;
  status: EnrollmentStatus;
  enrolledAt: Date;
  completedAt: Date | null;
  completedLessons: number;
  totalLessons: number;
  progressPercent: number;
  course: {
    id: string;
    slug: string;
    title: string;
    shortDescription: string;
    image: string;
    published: boolean;
    category: string;
  };
};

function mapEnrollment(
  enrollment: {
    id: string;
    status: EnrollmentStatus;
    enrolledAt: Date;
    completedAt: Date | null;
    course: {
      id: string;
      slug: string;
      title: string;
      shortDescription: string;
      image: string;
      published: boolean;
      category: { name: string };
    };
  },
  progress?: { completedLessons: number; totalLessons: number; percent: number },
): StudentEnrollmentRecord {
  return {
    id: enrollment.id,
    status: enrollment.status,
    enrolledAt: enrollment.enrolledAt,
    completedAt: enrollment.completedAt,
    completedLessons: progress?.completedLessons ?? 0,
    totalLessons: progress?.totalLessons ?? 0,
    progressPercent: progress?.percent ?? 0,
    course: {
      id: enrollment.course.id,
      slug: enrollment.course.slug,
      title: enrollment.course.title,
      shortDescription: enrollment.course.shortDescription,
      image: enrollment.course.image,
      published: enrollment.course.published,
      category: enrollment.course.category.name,
    },
  };
}

export async function getStudentEnrollments(
  userId: string,
): Promise<StudentEnrollmentRecord[]> {
  const enrollments = await prisma.enrollment.findMany({
    where: {
      userId,
      status: { in: visibleStatuses },
    },
    include: enrollmentCourseInclude,
    orderBy: { enrolledAt: "desc" },
  });

  const courseIds = enrollments.map((enrollment) => enrollment.course.id);
  const progressByCourse = await getProgressByCourse(userId, courseIds);

  return enrollments.map((enrollment) =>
    mapEnrollment(enrollment, progressByCourse.get(enrollment.course.id)),
  );
}

export async function getStudentEnrollment(
  userId: string,
  courseId: string,
): Promise<StudentEnrollmentRecord | null> {
  const enrollment = await prisma.enrollment.findUnique({
    where: {
      userId_courseId: { userId, courseId },
    },
    include: enrollmentCourseInclude,
  });

  if (!enrollment || !visibleStatuses.includes(enrollment.status)) {
    return null;
  }

  return mapEnrollment(enrollment);
}

export async function getStudentEnrollmentByCourseSlug(
  userId: string,
  slug: string,
): Promise<StudentEnrollmentRecord | null> {
  const enrollment = await prisma.enrollment.findFirst({
    where: {
      userId,
      status: { in: visibleStatuses },
      course: { slug },
    },
    include: enrollmentCourseInclude,
  });

  return enrollment ? mapEnrollment(enrollment) : null;
}

export async function isStudentEnrolled(
  userId: string,
  courseId: string,
): Promise<boolean> {
  const enrollment = await prisma.enrollment.findUnique({
    where: {
      userId_courseId: { userId, courseId },
    },
    select: { status: true },
  });

  return Boolean(enrollment && visibleStatuses.includes(enrollment.status));
}

export async function getStudentEnrollmentStats(userId: string) {
  const [total, active, completed] = await Promise.all([
    prisma.enrollment.count({
      where: { userId, status: { in: visibleStatuses } },
    }),
    prisma.enrollment.count({
      where: { userId, status: "ACTIVE" },
    }),
    prisma.enrollment.count({
      where: { userId, status: "COMPLETED" },
    }),
  ]);

  return { total, active, completed };
}

export async function getEnrolledCourseModules(courseId: string) {
  return prisma.module.findMany({
    where: { courseId },
    orderBy: { sortOrder: "asc" },
    select: {
      id: true,
      title: true,
      sortOrder: true,
    },
  });
}

async function getProgressByCourse(userId: string, courseIds: string[]) {
  const progressByCourse = new Map<
    string,
    { completedLessons: number; totalLessons: number; percent: number }
  >();

  if (courseIds.length === 0) {
    return progressByCourse;
  }

  const lessons = await prisma.lesson.findMany({
    where: {
      published: true,
      module: { courseId: { in: courseIds } },
    },
    select: {
      id: true,
      module: { select: { courseId: true } },
    },
  });

  const completed =
    lessons.length === 0
      ? []
      : await prisma.lessonProgress.findMany({
          where: {
            userId,
            completed: true,
            lessonId: { in: lessons.map((lesson) => lesson.id) },
          },
          select: { lessonId: true },
        });
  const completedIds = new Set(completed.map((row) => row.lessonId));

  for (const lesson of lessons) {
    const courseId = lesson.module.courseId;
    const current = progressByCourse.get(courseId) ?? {
      completedLessons: 0,
      totalLessons: 0,
      percent: 0,
    };
    current.totalLessons += 1;
    if (completedIds.has(lesson.id)) {
      current.completedLessons += 1;
    }
    current.percent =
      current.totalLessons === 0
        ? 0
        : Math.round((current.completedLessons / current.totalLessons) * 100);
    progressByCourse.set(courseId, current);
  }

  return progressByCourse;
}
