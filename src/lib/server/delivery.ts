import "server-only";

import type { CapstoneStatus } from "@prisma/client";
import { prisma } from "@/lib/db";

export const capstoneStatusLabel: Record<CapstoneStatus, string> = {
  PLAN: "Plan",
  IN_DEVELOPMENT: "In development",
  UNDER_REVIEW: "Under review",
  COMPLETE: "Complete",
};

export async function listDeliveryCourses() {
  return prisma.course.findMany({
    orderBy: { title: "asc" },
    select: {
      id: true,
      title: true,
      _count: { select: { liveSessions: true, enrollments: true } },
    },
  });
}

export async function getCourseDelivery(courseId: string) {
  return prisma.course.findUnique({
    where: { id: courseId },
    select: {
      id: true,
      title: true,
      liveSessions: {
        orderBy: { startsAt: "asc" },
        select: { id: true, title: true, startsAt: true, endsAt: true, place: true },
      },
      enrollments: {
        where: { status: { in: ["ACTIVE", "COMPLETED"] } },
        orderBy: { user: { name: "asc" } },
        select: {
          id: true,
          status: true,
          user: { select: { name: true, email: true } },
          capstone: { select: { status: true } },
        },
      },
    },
  });
}

export async function getEnrollmentDelivery(enrollmentId: string) {
  return prisma.enrollment.findUnique({
    where: { id: enrollmentId },
    select: {
      id: true,
      status: true,
      user: { select: { name: true, email: true } },
      course: { select: { title: true } },
      capstone: {
        select: {
          status: true,
          repoNote: true,
          feedback: {
            orderBy: { createdAt: "asc" },
            select: { id: true, body: true, createdAt: true, author: { select: { name: true } } },
          },
        },
      },
      weeklyPlan: { select: { weekOf: true, body: true } },
    },
  });
}

export async function getLiveSessionRoster(sessionId: string) {
  const session = await prisma.liveSession.findUnique({
    where: { id: sessionId },
    select: {
      id: true,
      title: true,
      startsAt: true,
      endsAt: true,
      place: true,
      courseId: true,
      course: { select: { title: true } },
    },
  });
  if (!session) return null;

  const enrollments = await prisma.enrollment.findMany({
    where: { courseId: session.courseId, status: { in: ["ACTIVE", "COMPLETED"] } },
    orderBy: { user: { name: "asc" } },
    select: { user: { select: { id: true, name: true, email: true } } },
  });
  const marks = await prisma.liveAttendance.findMany({
    where: { sessionId: session.id },
    select: { userId: true, present: true },
  });
  const marked = new Map(marks.map((item) => [item.userId, item.present]));

  return {
    session,
    learners: enrollments.map((item) => ({
      id: item.user.id,
      name: item.user.name,
      email: item.user.email,
      present: marked.get(item.user.id) ?? null,
    })),
  };
}

export async function listLiveSessions() {
  return prisma.liveSession.findMany({
    orderBy: { startsAt: "desc" },
    select: {
      id: true,
      title: true,
      startsAt: true,
      place: true,
      course: { select: { title: true } },
    },
  });
}

export async function listLearnerRecords() {
  return prisma.enrollment.findMany({
    where: { status: { in: ["ACTIVE", "COMPLETED"] } },
    orderBy: [{ course: { title: "asc" } }, { user: { name: "asc" } }],
    select: {
      id: true,
      user: { select: { name: true, email: true } },
      course: { select: { title: true } },
      capstone: { select: { status: true } },
    },
  });
}
