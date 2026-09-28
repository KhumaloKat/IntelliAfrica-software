import { PrismaClient } from "@prisma/client";
import { courses, legacyDroneCourseSlugs } from "../src/lib/courses";
import { learningPaths } from "../src/lib/learning-paths";

function categorySlug(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function seedCatalogueCourses(prisma: PrismaClient) {
  const categoryNames = [...new Set(courses.map((course) => course.category))];

  for (const [index, name] of categoryNames.entries()) {
    await prisma.courseCategory.upsert({
      where: { slug: categorySlug(name) },
      create: {
        slug: categorySlug(name),
        name,
        sortOrder: index + 1,
      },
      update: {
        name,
        sortOrder: index + 1,
      },
    });
  }

  const categories = await prisma.courseCategory.findMany();
  const categoryByName = new Map(
    categories.map((category) => [category.name, category]),
  );

  for (const [courseIndex, course] of courses.entries()) {
    const category = categoryByName.get(course.category);

    if (!category) {
      throw new Error(`Missing category ${course.category} for ${course.slug}`);
    }

    const alreadyThere = await prisma.course.findUnique({
      where: { slug: course.slug },
      select: { id: true },
    });

    const savedCourse = await prisma.course.upsert({
      where: { slug: course.slug },
      create: {
        slug: course.slug,
        title: course.title,
        shortDescription: course.shortDescription,
        description: course.description,
        overview: course.overview,
        image: course.image,
        level: course.level,
        platform: course.platform,
        durationLabel: course.durationLabel,
        categoryId: category.id,
        published: true,
        sortOrder: courseIndex + 1,
        learningOutcomes: course.learningOutcomes,
        industryApplications: course.industryApplications,
        requirements: course.requirements,
        targetAudience: course.targetAudience,
      },
      update: {
        title: course.title,
        shortDescription: course.shortDescription,
        description: course.description,
        overview: course.overview,
        image: course.image,
        level: course.level,
        platform: course.platform,
        durationLabel: course.durationLabel,
        categoryId: category.id,
        published: true,
        learningOutcomes: course.learningOutcomes,
        industryApplications: course.industryApplications,
        requirements: course.requirements,
        targetAudience: course.targetAudience,
      },
    });

    if (!alreadyThere) {
      console.log(`Restored missing course ${course.slug}`);
    }

    const existingModules = await prisma.module.findMany({
      where: { courseId: savedCourse.id },
      orderBy: { sortOrder: "asc" },
      include: {
        lessons: {
          orderBy: { sortOrder: "asc" },
          select: { title: true },
        },
      },
    });
    const existingModuleCount = existingModules.length;

    const progressCount =
      course.slug === "drone-light-show" ||
      course.slug === "real-estate-infrastructure-inspection"
        ? await prisma.lessonProgress.count({
            where: { lesson: { module: { courseId: savedCourse.id } } },
          })
        : 1;
    const outlineKey = (modules: { title: string; lessons: string[] }[]) =>
      JSON.stringify(
        modules.map((module) => ({ title: module.title, lessons: module.lessons })),
      );
    const existingOutlineKey = outlineKey(
      existingModules.map((module) => ({
        title: module.title,
        lessons: module.lessons.map((lesson) => lesson.title),
      })),
    );
    const wantedOutlineKey = outlineKey(
      course.modules.map((module) => ({
        title: module.title,
        lessons: module.lessons,
      })),
    );
    const shouldReplaceOutline =
      (course.slug === "drone-light-show" ||
        course.slug === "real-estate-infrastructure-inspection") &&
      progressCount === 0 &&
      existingOutlineKey !== wantedOutlineKey;

    if (shouldReplaceOutline) {
      await prisma.module.deleteMany({
        where: { courseId: savedCourse.id },
      });
    }

    if (existingModuleCount === 0 || shouldReplaceOutline) {
      for (const [moduleIndex, module] of course.modules.entries()) {
        await prisma.module.create({
          data: {
            courseId: savedCourse.id,
            title: module.title,
            sortOrder: moduleIndex + 1,
            lessons: {
              create: module.lessons.map((title, lessonIndex) => {
                const isStudioSlides =
                  course.slug === "drone-light-show" &&
                  moduleIndex === 0 &&
                  lessonIndex === 0;
                return {
                  title,
                  sortOrder: lessonIndex + 1,
                  published: true,
                  ...(isStudioSlides
                    ? {
                        mediaType: "PDF_SLIDES" as const,
                        pdfUrl:
                          "/course-slides/drone-light-show/module-01-skybrush-studio.pdf",
                        pdfPageCount: 29,
                      }
                    : {}),
                };
              }),
            },
          },
        });
      }
    }

    if (course.slug === "drone-light-show") {
      const existingTitles = new Set(
        (
          await prisma.module.findMany({
            where: { courseId: savedCourse.id },
            select: { title: true },
          })
        ).map((module) => module.title),
      );
      for (const [moduleIndex, module] of course.modules.entries()) {
        if (existingTitles.has(module.title)) continue;
        await prisma.module.create({
          data: {
            courseId: savedCourse.id,
            title: module.title,
            sortOrder: moduleIndex + 1,
            lessons: {
              create: module.lessons.map((title, lessonIndex) => ({
                title,
                sortOrder: lessonIndex + 1,
                published: true,
              })),
            },
          },
        });
      }

      for (const material of course.materials) {
        const existingMaterial = await prisma.courseMaterial.findFirst({
          where: { courseId: savedCourse.id, title: material.title },
        });
        if (!existingMaterial) {
          await prisma.courseMaterial.create({
            data: {
              courseId: savedCourse.id,
              title: material.title,
              type: "LINK",
              url: material.href ?? "",
            },
          });
        }
      }

      const firstLesson = await prisma.lesson.findFirst({
        where: { module: { courseId: savedCourse.id } },
        orderBy: [{ module: { sortOrder: "asc" } }, { sortOrder: "asc" }],
      });
      if (firstLesson && !firstLesson.pdfUrl) {
        await prisma.lesson.update({
          where: { id: firstLesson.id },
          data: {
            mediaType: "PDF_SLIDES",
            pdfUrl:
              "/course-slides/drone-light-show/module-01-skybrush-studio.pdf",
            pdfPageCount: 29,
            videoUrl: null,
          },
        });
      }

      const slidesTitle = "Module 1 slides — Skybrush Studio for Blender";
      const existingSlides = await prisma.courseMaterial.findFirst({
        where: { courseId: savedCourse.id, title: slidesTitle },
      });
      if (!existingSlides) {
        await prisma.courseMaterial.create({
          data: {
            courseId: savedCourse.id,
            title: slidesTitle,
            type: "PRESENTATION",
            url: "/course-slides/drone-light-show/module-01-skybrush-studio.pdf",
          },
        });
      }
    }

    if (course.slug === "real-estate-infrastructure-inspection") {
      for (const material of course.materials) {
        const url = material.href ?? "";
        const existingMaterial = await prisma.courseMaterial.findFirst({
          where: { courseId: savedCourse.id, url },
        });
        if (existingMaterial) {
          if (existingMaterial.title !== material.title) {
            await prisma.courseMaterial.update({
              where: { id: existingMaterial.id },
              data: { title: material.title },
            });
          }
        } else {
          await prisma.courseMaterial.create({
            data: {
              courseId: savedCourse.id,
              title: material.title,
              type: "LINK",
              url,
            },
          });
        }
      }
    }

    if (course.materials.length > 0) {
      const existingMaterialCount = await prisma.courseMaterial.count({
        where: { courseId: savedCourse.id },
      });
      if (existingMaterialCount === 0) {
        for (const material of course.materials) {
          await prisma.courseMaterial.create({
            data: {
              courseId: savedCourse.id,
              title: material.title,
              type: "LINK",
              url: material.href ?? "",
            },
          });
        }
      }
    }
  }

  await prisma.course.updateMany({
    where: { slug: { in: [...legacyDroneCourseSlugs] } },
    data: { published: false },
  });

  for (const [index, path] of learningPaths.entries()) {
    const savedPath = await prisma.learningPath.upsert({
      where: { slug: path.slug },
      create: {
        slug: path.slug,
        title: path.title,
        summary: path.summary,
        skills: path.skills,
        progression: path.progression,
        sortOrder: index + 1,
        published: true,
      },
      update: {
        title: path.title,
        summary: path.summary,
        skills: path.skills,
        progression: path.progression,
        sortOrder: index + 1,
        published: true,
      },
    });

    const linkedCourses = await prisma.course.findMany({
      where: { slug: { in: path.courseSlugs }, published: true },
      select: { id: true, slug: true },
    });
    const courseIdBySlug = new Map(linkedCourses.map((item) => [item.slug, item.id]));

    await prisma.learningPathCourse.deleteMany({ where: { pathId: savedPath.id } });
    const links = path.courseSlugs.flatMap((slug, courseIndex) => {
      const courseId = courseIdBySlug.get(slug);
      if (!courseId) {
        return [];
      }
      return [
        {
          pathId: savedPath.id,
          courseId,
          sortOrder: courseIndex + 1,
        },
      ];
    });
    if (links.length > 0) {
      await prisma.learningPathCourse.createMany({ data: links });
    }
  }

  const seeded = await prisma.course.findMany({
    include: {
      category: true,
      modules: {
        include: {
          _count: { select: { lessons: true } },
        },
      },
    },
    orderBy: { sortOrder: "asc" },
  });

  console.log(`Seeded ${seeded.length} courses:`);
  for (const course of seeded) {
    const lessonCount = course.modules.reduce(
      (total, module) => total + module._count.lessons,
      0,
    );
    console.log(
      `- ${course.slug} | ${course.category.name} | ${course.modules.length} modules | ${lessonCount} lessons | published=${course.published}`,
    );
  }
}

async function main() {
  const prisma = new PrismaClient();
  try {
    await seedCatalogueCourses(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

const invokedDirectly = process.argv[1]?.includes("seed-catalogue");
if (invokedDirectly) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
