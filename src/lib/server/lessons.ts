import "server-only";

import type { EnrollmentStatus, MaterialType } from "@prisma/client";
import { resolveCourseSlug } from "@/lib/course-slug-aliases";
import { prisma } from "@/lib/db";

const visibleEnrollmentStatuses: EnrollmentStatus[] = ["ACTIVE", "COMPLETED"];

export type CourseProgressSummary = {
  completedLessons: number;
  totalLessons: number;
  percent: number;
};

export type LessonNavItem = {
  id: string;
  title: string;
  sortOrder: number;
  completed: boolean;
  lastAccessedAt: Date | null;
};

export type ModuleOutline = {
  id: string;
  title: string;
  sortOrder: number;
  lessons: LessonNavItem[];
};

export type CourseMaterialItem = {
  id: string;
  title: string;
  type: MaterialType;
  url: string;
};

export type EnrolledCourseLearning = {
  enrollmentId: string;
  enrollmentStatus: EnrollmentStatus;
  course: {
    id: string;
    slug: string;
    title: string;
    description: string;
    image: string;
    category: string;
  };
  progress: CourseProgressSummary;
  modules: ModuleOutline[];
  materials: CourseMaterialItem[];
  continueLessonId: string | null;
};

export type EnrolledLessonView = {
  enrollmentId: string;
  enrollmentStatus: EnrollmentStatus;
  course: {
    id: string;
    slug: string;
    title: string;
    category: string;
  };
  module: {
    id: string;
    title: string;
  };
  lesson: {
    id: string;
    title: string;
    description: string | null;
    content: string | null;
    mediaType: "VIDEO" | "PDF_SLIDES";
    videoUrl: string | null;
    pdfUrl: string | null;
    pdfPageCount: number | null;
    completed: boolean;
    materials: CourseMaterialItem[];
  };
  modules: ModuleOutline[];
  previousLessonId: string | null;
  nextLessonId: string | null;
};

function failLessonQuery(context: string, error: unknown): never {
  console.error(`[lessons] ${context}`, error);
  throw new Error("Unable to load lesson data. Please try again later.");
}

function percentComplete(completed: number, total: number) {
  if (total <= 0) {
    return 0;
  }
  return Math.round((completed / total) * 100);
}

function mapMaterials(
  materials: { id: string; title: string; type: MaterialType; url: string }[],
): CourseMaterialItem[] {
  return materials
    .filter((material) => material.url.trim().length > 0)
    .map((material) => ({
      id: material.id,
      title: material.title,
      type: material.type,
      url: material.url,
    }));
}

function flattenLessonIds(modules: ModuleOutline[]) {
  return modules.flatMap((module) => module.lessons.map((lesson) => lesson.id));
}

function progressFromModules(modules: ModuleOutline[]): CourseProgressSummary {
  const lessons = modules.flatMap((module) => module.lessons);
  const completedLessons = lessons.filter((lesson) => lesson.completed).length;
  const totalLessons = lessons.length;
  return {
    completedLessons,
    totalLessons,
    percent: percentComplete(completedLessons, totalLessons),
  };
}

function continueLessonIdFromModules(modules: ModuleOutline[]) {
  const lessons = modules.flatMap((module) => module.lessons);
  if (lessons.length === 0) {
    return null;
  }

  const incompleteAccessed = lessons
    .filter((lesson) => !lesson.completed && lesson.lastAccessedAt)
    .sort(
      (a, b) =>
        (b.lastAccessedAt?.getTime() ?? 0) - (a.lastAccessedAt?.getTime() ?? 0),
    );

  if (incompleteAccessed[0]) {
    return incompleteAccessed[0].id;
  }

  return lessons[0].id;
}

function adjacentLessonIds(orderedIds: string[], lessonId: string) {
  const index = orderedIds.indexOf(lessonId);
  if (index === -1) {
    return { previousLessonId: null, nextLessonId: null };
  }

  return {
    previousLessonId: index > 0 ? orderedIds[index - 1] : null,
    nextLessonId: index < orderedIds.length - 1 ? orderedIds[index + 1] : null,
  };
}

function mapModules(
  modules: {
    id: string;
    title: string;
    sortOrder: number;
    lessons: {
      id: string;
      title: string;
      sortOrder: number;
      progress: { completed: boolean; lastAccessedAt: Date }[];
    }[];
  }[],
): ModuleOutline[] {
  return modules.map((module) => ({
    id: module.id,
    title: module.title,
    sortOrder: module.sortOrder,
    lessons: module.lessons.map((lesson) => {
      const progress = lesson.progress[0];
      return {
        id: lesson.id,
        title: lesson.title,
        sortOrder: lesson.sortOrder,
        completed: progress?.completed ?? false,
        lastAccessedAt: progress?.lastAccessedAt ?? null,
      };
    }),
  }));
}

export async function getEnrolledCourseWithLessons(
  userId: string,
  slug: string,
): Promise<EnrolledCourseLearning | null> {
  if (!userId) {
    return null;
  }

  const canonicalSlug = resolveCourseSlug(slug);

  try {
    const enrollment = await prisma.enrollment.findFirst({
      where: {
        userId,
        status: { in: visibleEnrollmentStatuses },
        course: {
          slug: canonicalSlug,
        },
      },
      include: {
        course: {
          include: {
            category: true,
            materials: {
              where: { lessonId: null },
              orderBy: { createdAt: "asc" },
            },
            modules: {
              orderBy: { sortOrder: "asc" },
              include: {
                lessons: {
                  where: { published: true },
                  orderBy: { sortOrder: "asc" },
                  select: {
                    id: true,
                    title: true,
                    sortOrder: true,
                    progress: {
                      where: { userId },
                      select: {
                        completed: true,
                        lastAccessedAt: true,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!enrollment) {
      return null;
    }

    const modules = mapModules(enrollment.course.modules);
    return {
      enrollmentId: enrollment.id,
      enrollmentStatus: enrollment.status,
      course: {
        id: enrollment.course.id,
        slug: enrollment.course.slug,
        title: enrollment.course.title,
        description: enrollment.course.description,
        image: enrollment.course.image,
        category: enrollment.course.category.name,
      },
      progress: progressFromModules(modules),
      modules,
      materials: mapMaterials(enrollment.course.materials),
      continueLessonId: continueLessonIdFromModules(modules),
    };
  } catch (error) {
    failLessonQuery("getEnrolledCourseWithLessons", error);
  }
}

export async function getEnrolledLesson(
  userId: string,
  courseSlug: string,
  lessonId: string,
): Promise<EnrolledLessonView | null> {
  if (!userId || !lessonId) {
    return null;
  }

  const canonicalSlug = resolveCourseSlug(courseSlug);

  try {
    const lesson = await prisma.lesson.findFirst({
      where: {
        id: lessonId,
        published: true,
        module: {
          course: {
            slug: canonicalSlug,
          },
        },
      },
      include: {
        materials: {
          orderBy: { createdAt: "asc" },
        },
        module: {
          include: {
            course: {
              include: {
                category: true,
                modules: {
                  orderBy: { sortOrder: "asc" },
                  include: {
                    lessons: {
                      where: { published: true },
                      orderBy: { sortOrder: "asc" },
                      select: {
                        id: true,
                        title: true,
                        sortOrder: true,
                        progress: {
                          where: { userId },
                          select: {
                            completed: true,
                            lastAccessedAt: true,
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        progress: {
          where: { userId },
          select: { completed: true },
        },
      },
    });

    if (!lesson) {
      return null;
    }

    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId: lesson.module.course.id,
        },
      },
      select: {
        id: true,
        status: true,
      },
    });

    if (
      !enrollment ||
      !visibleEnrollmentStatuses.includes(enrollment.status)
    ) {
      return null;
    }

    const modules = mapModules(lesson.module.course.modules);
    const { previousLessonId, nextLessonId } = adjacentLessonIds(
      flattenLessonIds(modules),
      lesson.id,
    );

    return {
      enrollmentId: enrollment.id,
      enrollmentStatus: enrollment.status,
      course: {
        id: lesson.module.course.id,
        slug: lesson.module.course.slug,
        title: lesson.module.course.title,
        category: lesson.module.course.category.name,
      },
      module: {
        id: lesson.module.id,
        title: lesson.module.title,
      },
      lesson: {
        id: lesson.id,
        title: lesson.title,
        description: lesson.description,
        content: lesson.content,
        mediaType: lesson.mediaType,
        videoUrl: lesson.videoUrl,
        pdfUrl: lesson.pdfUrl,
        pdfPageCount: lesson.pdfPageCount,
        completed: lesson.progress[0]?.completed ?? false,
        materials: mapMaterials(lesson.materials),
      },
      modules,
      previousLessonId,
      nextLessonId,
    };
  } catch (error) {
    failLessonQuery("getEnrolledLesson", error);
  }
}

export async function getCourseProgress(
  userId: string,
  courseId: string,
): Promise<CourseProgressSummary> {
  try {
    const [totalLessons, completedLessons] = await Promise.all([
      prisma.lesson.count({
        where: {
          published: true,
          module: { courseId },
        },
      }),
      prisma.lessonProgress.count({
        where: {
          userId,
          completed: true,
          lesson: {
            published: true,
            module: { courseId },
          },
        },
      }),
    ]);

    return {
      completedLessons,
      totalLessons,
      percent: percentComplete(completedLessons, totalLessons),
    };
  } catch (error) {
    failLessonQuery("getCourseProgress", error);
  }
}

export async function getLessonProgress(userId: string, lessonId: string) {
  try {
    return prisma.lessonProgress.findUnique({
      where: {
        userId_lessonId: { userId, lessonId },
      },
      select: {
        completed: true,
        completedAt: true,
        lastAccessedAt: true,
      },
    });
  } catch (error) {
    failLessonQuery("getLessonProgress", error);
  }
}

export async function getOrderedPublishedLessonIds(courseId: string) {
  try {
    const modules = await prisma.module.findMany({
      where: { courseId },
      orderBy: { sortOrder: "asc" },
      select: {
        lessons: {
          where: { published: true },
          orderBy: { sortOrder: "asc" },
          select: { id: true },
        },
      },
    });

    return modules.flatMap((module) => module.lessons.map((lesson) => lesson.id));
  } catch (error) {
    failLessonQuery("getOrderedPublishedLessonIds", error);
  }
}

export async function getNextLesson(courseId: string, lessonId: string) {
  const ids = await getOrderedPublishedLessonIds(courseId);
  return adjacentLessonIds(ids, lessonId).nextLessonId;
}

export async function getPreviousLesson(courseId: string, lessonId: string) {
  const ids = await getOrderedPublishedLessonIds(courseId);
  return adjacentLessonIds(ids, lessonId).previousLessonId;
}

export async function getContinueLesson(userId: string, courseId: string) {
  if (!userId) {
    return null;
  }

  try {
    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: { userId, courseId },
      },
      select: {
        status: true,
        course: {
          select: {
            modules: {
              orderBy: { sortOrder: "asc" },
              select: {
                id: true,
                title: true,
                sortOrder: true,
                lessons: {
                  where: { published: true },
                  orderBy: { sortOrder: "asc" },
                  select: {
                    id: true,
                    title: true,
                    sortOrder: true,
                    progress: {
                      where: { userId },
                      select: {
                        completed: true,
                        lastAccessedAt: true,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (
      !enrollment ||
      !visibleEnrollmentStatuses.includes(enrollment.status)
    ) {
      return null;
    }

    return continueLessonIdFromModules(mapModules(enrollment.course.modules));
  } catch (error) {
    failLessonQuery("getContinueLesson", error);
  }
}

export async function recordLessonAccess(userId: string, lessonId: string) {
  const now = new Date();

  try {
    await prisma.lessonProgress.upsert({
      where: {
        userId_lessonId: { userId, lessonId },
      },
      create: {
        userId,
        lessonId,
        completed: false,
        lastAccessedAt: now,
      },
      update: {
        lastAccessedAt: now,
      },
    });
  } catch (error) {
    console.error("[lessons] recordLessonAccess", error);
  }
}

export function calcCourseProgressPercent(
  completedLessons: number,
  totalLessons: number,
) {
  return percentComplete(completedLessons, totalLessons);
}

export async function getManyCourseProgress(
  items: { userId: string; courseId: string }[],
): Promise<Map<string, CourseProgressSummary>> {
  const result = new Map<string, CourseProgressSummary>();
  if (items.length === 0) {
    return result;
  }

  const courseIds = [...new Set(items.map((item) => item.courseId))];
  const userIds = [...new Set(items.map((item) => item.userId))];

  const [lessons, completedRows] = await Promise.all([
    prisma.lesson.findMany({
      where: {
        published: true,
        module: { courseId: { in: courseIds } },
      },
      select: {
        id: true,
        module: { select: { courseId: true } },
      },
    }),
    prisma.lessonProgress.findMany({
      where: {
        userId: { in: userIds },
        completed: true,
        lesson: {
          published: true,
          module: { courseId: { in: courseIds } },
        },
      },
      select: {
        userId: true,
        lessonId: true,
      },
    }),
  ]);

  const lessonIdsByCourse = new Map<string, string[]>();
  for (const lesson of lessons) {
    const list = lessonIdsByCourse.get(lesson.module.courseId) ?? [];
    list.push(lesson.id);
    lessonIdsByCourse.set(lesson.module.courseId, list);
  }

  const completedByUser = new Map<string, Set<string>>();
  for (const row of completedRows) {
    const set = completedByUser.get(row.userId) ?? new Set<string>();
    set.add(row.lessonId);
    completedByUser.set(row.userId, set);
  }

  for (const item of items) {
    const lessonIds = lessonIdsByCourse.get(item.courseId) ?? [];
    const completedSet = completedByUser.get(item.userId) ?? new Set<string>();
    const completedLessons = lessonIds.filter((id) => completedSet.has(id)).length;
    const totalLessons = lessonIds.length;
    result.set(`${item.userId}:${item.courseId}`, {
      completedLessons,
      totalLessons,
      percent: percentComplete(completedLessons, totalLessons),
    });
  }

  return result;
}
