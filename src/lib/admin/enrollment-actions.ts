"use server";

import { revalidatePath } from "next/cache";
import { requireAdminActor } from "@/lib/admin/action-utils";
import { idSchema } from "@/lib/admin/schemas";
import { prisma } from "@/lib/db";

export async function setEnrollmentStatus(formData: FormData) {
  await requireAdminActor();
  const enrollmentId = idSchema.safeParse(formData.get("enrollmentId"));
  const nextStatus = formData.get("status");
  if (!enrollmentId.success || (nextStatus !== "ACTIVE" && nextStatus !== "CANCELLED")) {
    return;
  }

  const enrollment = await prisma.enrollment.findUnique({
    where: { id: enrollmentId.data },
    select: { id: true, status: true, userId: true, courseId: true },
  });
  if (!enrollment) {
    return;
  }

  if (enrollment.status === "COMPLETED") {
    return;
  }

  await prisma.enrollment.update({
    where: { id: enrollment.id },
    data: {
      status: nextStatus,
      completedAt: null,
    },
  });

  revalidatePath("/admin/enrollments");
  revalidatePath("/admin/dashboard");
  revalidatePath(`/admin/students/${enrollment.userId}`);
  revalidatePath("/student/dashboard");
}
