"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminActor } from "@/lib/admin/action-utils";
import { prisma } from "@/lib/db";

export async function createOrganisation(formData: FormData) {
  await requireAdminActor();
  const name = String(formData.get("name") ?? "").trim();
  const email = z.email().safeParse(String(formData.get("email") ?? "").trim().toLowerCase());
  if (name.length < 2 || !email.success) {
    return;
  }
  const owner = await prisma.user.findUnique({
    where: { email: email.data },
    select: { id: true, role: true, ownedOrganisation: { select: { id: true } } },
  });
  if (!owner || owner.role === "ADMIN" || owner.role === "INSTRUCTOR" || owner.ownedOrganisation) {
    return;
  }
  await prisma.$transaction(async (tx) => {
    await tx.user.update({ where: { id: owner.id }, data: { role: "EMPLOYER" } });
    await tx.organisation.create({ data: { name, ownerId: owner.id } });
  });
  revalidatePath("/admin/employers");
}

export async function addOrganisationMember(formData: FormData) {
  await requireAdminActor();
  const organisationId = String(formData.get("organisationId") ?? "");
  const email = z.email().safeParse(String(formData.get("email") ?? "").trim().toLowerCase());
  if (!email.success) {
    return;
  }
  const organisation = await prisma.organisation.findUnique({
    where: { id: organisationId },
    select: { id: true, ownerId: true },
  });
  const learner = await prisma.user.findUnique({
    where: { email: email.data },
    select: { id: true, role: true },
  });
  if (!organisation || !learner || learner.role !== "STUDENT" || learner.id === organisation.ownerId) {
    return;
  }
  await prisma.organisationMember.create({
    data: { organisationId: organisation.id, userId: learner.id },
  }).catch(() => undefined);
  revalidatePath("/admin/employers");
  revalidatePath("/employer");
}
