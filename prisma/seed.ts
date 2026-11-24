import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { seedCatalogueCourses } from "./seed-catalogue";
import { seedTeamMembers } from "./seed-team";
import { seedStudents } from "./seed-students";

const prisma = new PrismaClient();

async function main() {
  await seedCatalogueCourses(prisma);

  // Override with ADMIN_EMAIL / ADMIN_PASSWORD when seeding a real environment.
  const adminEmail = (
    process.env.ADMIN_EMAIL?.trim() || "admin@intelliafrica.local"
  ).toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "AdminTest123";

  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await prisma.user.upsert({
    where: { email: adminEmail },
    create: {
      name: "Administrator",
      email: adminEmail,
      passwordHash,
      role: "ADMIN",
      isEmailVerified: true,
      emailVerified: new Date(),
    },
    update: {
      passwordHash,
      role: "ADMIN",
      isEmailVerified: true,
      emailVerified: new Date(),
    },
  });
  console.log(`Admin user upserted: ${adminEmail}`);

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
