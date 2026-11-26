"use server";

import { revalidatePath } from "next/cache";
import type { CapstoneStatus } from "@prisma/client";
import { idSchema } from "@/lib/admin/schemas";
import { requireInstructor } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";

const STATUSES: CapstoneStatus[] = ["PLAN", "IN_DEVELOPMENT", "UNDER_REVIEW", "COMPLETE"];

function refreshLearner(userId?: string) {
  revalidatePath("/student/dashboard");
  revalidatePath("/admin/delivery");
  revalidatePath("/instructor/learners");
  revalidatePath("/instructor/live");
  if (userId) revalidatePath(`/admin/students/${userId}`);
}

export async function saveCapstone(formData: FormData) {
  await requireInstructor();
  const enrollmentId = idSchema.safeParse(formData.get("enrollmentId"));
  const status = formData.get("status");
  const repoNote = String(formData.get("repoNote") ?? "").trim().slice(0, 2000);
  if (!enrollmentId.success || !STATUSES.includes(status as CapstoneStatus)) return;

  const enrollment = await prisma.enrollment.findUnique({
    where: { id: enrollmentId.data },
    select: { id: true, userId: true },
  });
  if (!enrollment) return;

  await prisma.capstone.upsert({
    where: { enrollmentId: enrollment.id },
    create: { enrollmentId: enrollment.id, status: status as CapstoneStatus, repoNote },
    update: { status: status as CapstoneStatus, repoNote },
  });
  refreshLearner(enrollment.userId);
}

export async function addMentorFeedback(formData: FormData) {
  const actor = await requireInstructor();
  const enrollmentId = idSchema.safeParse(formData.get("enrollmentId"));
  const body = String(formData.get("body") ?? "").trim();
  if (!enrollmentId.success || body.length < 1 || body.length > 4000) return;

  const capstone = await prisma.capstone.findUnique({
    where: { enrollmentId: enrollmentId.data },
    select: { id: true, enrollment: { select: { userId: true } } },
  });
  if (!capstone) return;

  await prisma.mentorFeedback.create({
    data: { capstoneId: capstone.id, authorId: actor.id, body },
  });
  refreshLearner(capstone.enrollment.userId);
}

export async function saveWeeklyPlan(formData: FormData) {
  await requireInstructor();
  const enrollmentId = idSchema.safeParse(formData.get("enrollmentId"));
  const week = String(formData.get("weekOf") ?? "");
  const body = String(formData.get("body") ?? "").trim();
  if (!enrollmentId.success || !/^\d{4}-\d{2}-\d{2}$/.test(week) || body.length < 1 || body.length > 4000) {
    return;
  }

  const enrollment = await prisma.enrollment.findUnique({
    where: { id: enrollmentId.data },
    select: { id: true, userId: true },
  });
  if (!enrollment) return;

  const weekOf = new Date(`${week}T12:00:00.000Z`);
  await prisma.weeklyPlan.upsert({
    where: { enrollmentId: enrollment.id },
    create: { enrollmentId: enrollment.id, weekOf, body },
    update: { weekOf, body },
  });
  refreshLearner(enrollment.userId);
}

export async function createLiveSession(formData: FormData) {
  await requireInstructor();
  const courseId = idSchema.safeParse(formData.get("courseId"));
  const title = String(formData.get("title") ?? "").trim();
  const place = String(formData.get("place") ?? "").trim().slice(0, 200);
  const startsAt = new Date(String(formData.get("startsAt") ?? ""));
  const endsAt = new Date(String(formData.get("endsAt") ?? ""));
  if (!courseId.success || title.length < 3 || title.length > 160) return;
  if (Number.isNaN(startsAt.getTime()) || Number.isNaN(endsAt.getTime()) || endsAt <= startsAt) return;

  const course = await prisma.course.findUnique({
    where: { id: courseId.data },
    select: { id: true },
  });
  if (!course) return;

  await prisma.liveSession.create({
    data: { courseId: course.id, title, place, startsAt, endsAt },
  });
  revalidatePath(`/admin/delivery/${course.id}`);
  revalidatePath("/instructor/live");
  revalidatePath("/student/dashboard");
}

export async function saveLiveAttendance(formData: FormData) {
  const actor = await requireInstructor();
  const sessionId = idSchema.safeParse(formData.get("sessionId"));
  if (!sessionId.success) return;

  const session = await prisma.liveSession.findUnique({
    where: { id: sessionId.data },
    select: { id: true, courseId: true },
  });
  if (!session) return;

  const enrolled = await prisma.enrollment.findMany({
    where: { courseId: session.courseId, status: { in: ["ACTIVE", "COMPLETED"] } },
    select: { userId: true },
  });
  const allowed = new Set(enrolled.map((item) => item.userId));
  const userIds = [...new Set(formData.getAll("userId").map(String))].filter((id) => allowed.has(id));
  const present = new Set(formData.getAll("present").map(String));

  await prisma.$transaction(
    userIds.map((userId) =>
      prisma.liveAttendance.upsert({
        where: { sessionId_userId: { sessionId: session.id, userId } },
        create: { sessionId: session.id, userId, present: present.has(userId), markedById: actor.id },
        update: { present: present.has(userId), markedById: actor.id, markedAt: new Date() },
      }),
    ),
  );
  revalidatePath(`/admin/delivery/sessions/${session.id}`);
  revalidatePath(`/instructor/live/${session.id}`);
  revalidatePath("/student/dashboard");
}
