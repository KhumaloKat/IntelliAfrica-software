"use server";

import { revalidatePath } from "next/cache";
import { requireInstructor } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";

export async function saveAttendance(formData: FormData) {
  const actor = await requireInstructor();
  const sessionId = String(formData.get("sessionId") ?? "");
  const session = await prisma.courseSession.findUnique({
    where: { id: sessionId },
    select: { id: true, confirmed: true },
  });
  if (!session?.confirmed) {
    return;
  }
  const registrationIds = formData.getAll("registrationId").map(String);
  const present = new Set(formData.getAll("present").map(String));
  const allowed = await prisma.registration.findMany({
    where: {
      id: { in: registrationIds },
      sessionId,
      status: { in: ["PAID", "INVOICE_REQUESTED"] },
    },
    select: { id: true },
  });
  for (const row of allowed) {
    await prisma.attendance.upsert({
      where: { registrationId: row.id },
      create: {
        sessionId,
        registrationId: row.id,
        present: present.has(row.id),
        markedById: actor.id,
      },
      update: {
        present: present.has(row.id),
        markedById: actor.id,
        markedAt: new Date(),
      },
    });
  }
  revalidatePath("/instructor");
  revalidatePath(`/instructor/sessions/${sessionId}`);
}
