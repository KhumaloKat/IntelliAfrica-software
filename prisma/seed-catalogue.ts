import { PrismaClient } from "@prisma/client";
import { academyProgrammes } from "../src/lib/academy-programmes";
import { legacyDroneCourseSlugs } from "../src/lib/courses";

export async function seedCatalogueCourses(prisma: PrismaClient) {
  const liveSlugs = academyProgrammes.map((item) => item.slug);

  const unpublishedCourses = await prisma.course.updateMany({
    where: { slug: { notIn: liveSlugs } },
    data: { published: false },
  });
  const unpublishedDrones = await prisma.course.updateMany({
    where: { slug: { in: [...legacyDroneCourseSlugs] } },
    data: { published: false },
  });
  const unpublishedPaths = await prisma.learningPath.updateMany({
    data: { published: false },
  });

  if (liveSlugs.length > 0) {
    await prisma.course.updateMany({
      where: { slug: { in: liveSlugs } },
      data: { published: true },
    });
  }

  console.log(
    `Unpublished ${unpublishedCourses.count} cloud-academy courses, ${unpublishedDrones.count} legacy drone courses, and ${unpublishedPaths.count} learning paths. Public catalogue is the software and AI programmes only.`,
  );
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
