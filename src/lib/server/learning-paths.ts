import "server-only";

import { courses as catalogueCourses } from "@/lib/courses";
import { learningPaths } from "@/lib/learning-paths";
import { prisma } from "@/lib/db";

function cataloguePathCourses(slugs: string[]) {
  return slugs.flatMap((slug) => {
    const course = catalogueCourses.find((item) => item.slug === slug);
    if (!course) return [];
    return [
      {
        course: {
          slug: course.slug,
          title: course.title,
          shortDescription: course.shortDescription,
          published: true,
          level: course.level,
          platform: course.platform,
        },
      },
    ];
  });
}

function catalogueLearningPaths() {
  return learningPaths.map((path) => ({
    slug: path.slug,
    title: path.title,
    summary: path.summary,
    skills: path.skills,
    progression: path.progression,
    courses: cataloguePathCourses(path.courseSlugs),
  }));
}

export async function getPublishedLearningPaths() {
  try {
    return await prisma.learningPath.findMany({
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
  } catch (error) {
    console.error("[learning-paths] getPublishedLearningPaths; showing the catalogue shipped with the site", error);
    return catalogueLearningPaths();
  }
}

export async function getPathsForCourseSlug(slug: string) {
  try {
    return await prisma.learningPath.findMany({
      where: {
        published: true,
        courses: { some: { course: { slug, published: true } } },
      },
      orderBy: { sortOrder: "asc" },
      select: { slug: true, title: true },
    });
  } catch (error) {
    console.error("[learning-paths] getPathsForCourseSlug; showing the catalogue shipped with the site", error);
    return learningPaths
      .filter((path) => path.courseSlugs.includes(slug))
      .map((path) => ({ slug: path.slug, title: path.title }));
  }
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
