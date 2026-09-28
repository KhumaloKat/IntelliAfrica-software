import "server-only";

import { prisma } from "@/lib/db";

export async function fulfillApprovedPendingEnrollmentRequests(user: {
  id: string;
  email: string;
  role: string;
}) {
  if (user.role !== "STUDENT") {
    return;
  }

  const pending = await prisma.enrollmentRequest.findMany({
    where: {
      email: user.email,
      status: "APPROVED_PENDING_ACCOUNT",
    },
    select: { id: true, courseId: true },
  });

  for (const request of pending) {
    const existing = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: user.id,
          courseId: request.courseId,
        },
      },
      select: { id: true, status: true },
    });

    if (!existing) {
      await prisma.enrollment.create({
        data: {
          userId: user.id,
          courseId: request.courseId,
          status: "ACTIVE",
        },
      });
    } else if (existing.status === "CANCELLED") {
      await prisma.enrollment.update({
        where: { id: existing.id },
        data: {
          status: "ACTIVE",
          enrolledAt: new Date(),
          completedAt: null,
        },
      });
    }

    await prisma.enrollmentRequest.update({
      where: { id: request.id },
      data: {
        userId: user.id,
        status: "APPROVED",
        approvedAt: new Date(),
      },
    });
  }
}
