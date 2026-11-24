import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

export async function seedAdmin(prisma: PrismaClient) {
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
}

async function main() {
  const prisma = new PrismaClient();
  try {
    await seedAdmin(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

const invokedDirectly = process.argv[1]?.includes("seed-admin");
if (invokedDirectly) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
