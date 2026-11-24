import { PrismaClient } from "@prisma/client";
import { seedAdmin } from "./seed-admin";
import { seedCatalogueCourses } from "./seed-catalogue";
import { seedTeamMembers } from "./seed-team";
import { seedStudents } from "./seed-students";

const prisma = new PrismaClient();

async function main() {
  await seedCatalogueCourses(prisma);
  await seedAdmin(prisma);
  await seedTeamMembers(prisma);
  await seedStudents(prisma);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
