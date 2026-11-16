"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminActor } from "@/lib/admin/action-utils";
import { prisma } from "@/lib/db";

export async function setInstructorRole(formData: FormData) {
  await requireAdminActor();
  const email = z.email().safeParse(String(formData.get("email") ?? "").trim().toLowerCase());
  const role = z.enum(["STUDENT", "INSTRUCTOR"]).safeParse(formData.get("role"));
  if (!email.success || !role.success) {
    return;
  }
  const user = await prisma.user.findUnique({ where: { email: email.data }, select: { id: true, role: true } });
  if (!user || user.role === "ADMIN") {
    return;
  }
  await prisma.user.update({ where: { id: user.id }, data: { role: role.data } });
  revalidatePath("/admin/staff");
}
