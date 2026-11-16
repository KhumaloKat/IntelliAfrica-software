"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { requireAdminActor } from "@/lib/admin/action-utils";
import { prisma } from "@/lib/db";

const statementFor = (courseTitle: string) =>
  `IntelliAfrica completion record for ${courseTitle}. This is not an award from an external examining body.`;

export async function issueCompletionAward(formData: FormData) {
  const actor = await requireAdminActor();
  const enrollmentId = String(formData.get("enrollmentId") ?? "");
  const enrollment = await prisma.enrollment.findUnique({
    where: { id: enrollmentId },
    include: { course: { select: { id: true, title: true } }, user: { select: { id: true } } },
  });
  if (!enrollment || enrollment.status === "CANCELLED") {
    return;
  }
  const existing = await prisma.certificate.findUnique({
    where: { userId_courseId: { userId: enrollment.userId, courseId: enrollment.courseId } },
  });
  if (existing && !existing.revokedAt) {
    return;
  }
  const number = `IA-${new Date().getFullYear()}-${randomBytes(3).toString("hex").toUpperCase()}`;
  const statement = statementFor(enrollment.course.title);
  await prisma.$transaction(async (tx) => {
    const certificate = existing
      ? await tx.certificate.update({
          where: { id: existing.id },
          data: {
            certificateNumber: number,
            statement,
            issuedAt: new Date(),
            revokedAt: null,
          },
        })
      : await tx.certificate.create({
          data: {
            userId: enrollment.userId,
            courseId: enrollment.courseId,
            certificateNumber: number,
            statement,
          },
        });
    await tx.awardAudit.create({
      data: {
        certificateId: certificate.id,
        actorId: actor.id,
        action: "ISSUED",
        note: statement,
      },
    });
    if (enrollment.status !== "COMPLETED") {
      await tx.enrollment.update({
        where: { id: enrollment.id },
        data: { status: "COMPLETED", completedAt: new Date() },
      });
    }
  });
  revalidatePath("/admin/enrollments");
  revalidatePath("/admin/awards");
  revalidatePath("/student/dashboard");
}

export async function revokeCompletionAward(formData: FormData) {
  const actor = await requireAdminActor();
  const certificateId = String(formData.get("certificateId") ?? "");
  const note = String(formData.get("note") ?? "").trim();
  if (note.length < 8) {
    return;
  }
  const certificate = await prisma.certificate.findUnique({ where: { id: certificateId } });
  if (!certificate || certificate.revokedAt) {
    return;
  }
  await prisma.$transaction(async (tx) => {
    await tx.certificate.update({
      where: { id: certificate.id },
      data: { revokedAt: new Date() },
    });
    await tx.awardAudit.create({
      data: {
        certificateId: certificate.id,
        actorId: actor.id,
        action: "REVOKED",
        note,
      },
    });
  });
  revalidatePath("/admin/awards");
  revalidatePath("/student/dashboard");
}
