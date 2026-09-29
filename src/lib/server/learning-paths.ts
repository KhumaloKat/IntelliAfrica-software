import "server-only";

import { prisma } from "@/lib/db";

export async function getPublishedLearningPaths() {
  return prisma.learningPath.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
    include: {
      courses: {
        orderBy: { sortOrder: "asc" },
        include: {
          course: {
            select: {
              slug: true,
              title: true,
              shortDescription: true,
              published: true,
              level: true,
              platform: true,
            },
          },
        },
      },
    },
  });
}

export async function getPathsForCourseSlug(slug: string) {
  const paths = await prisma.learningPath.findMany({
    where: {
      published: true,
      courses: { some: { course: { slug, published: true } } },
    },
    orderBy: { sortOrder: "asc" },
    select: { slug: true, title: true },
  });
  return paths;
}

export async function listAdminLearningPaths() {
  return prisma.learningPath.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      courses: {
        orderBy: { sortOrder: "asc" },
        include: { course: { select: { slug: true, title: true } } },
      },
    },
  });
}

export async function getAdminLearningPath(id: string) {
  return prisma.learningPath.findUnique({
    where: { id },
    include: {
      courses: {
        orderBy: { sortOrder: "asc" },
        include: { course: { select: { slug: true, title: true } } },
      },
    },
  });
}
