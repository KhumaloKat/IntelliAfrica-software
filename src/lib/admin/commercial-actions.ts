"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminActor } from "@/lib/admin/action-utils";
import { prisma } from "@/lib/db";
import { randsToCents } from "@/lib/payments/money";

const stageSchema = z.enum(["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL", "WON", "LOST", "ARCHIVED"]);

export async function setLeadStage(formData: FormData) {
  await requireAdminActor();
  const id = z.string().cuid().safeParse(formData.get("leadId"));
  const stage = stageSchema.safeParse(formData.get("stage"));
  if (!id.success || !stage.success) {
    return;
  }
  await prisma.lead.update({
    where: { id: id.data },
    data: { stage: stage.data },
  });
  revalidatePath("/admin/leads");
  revalidatePath(`/admin/leads/${id.data}`);
}

export async function createCourseSession(formData: FormData) {
  await requireAdminActor();
  const title = String(formData.get("title") ?? "").trim();
  const delivery = String(formData.get("delivery") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const startsAt = new Date(String(formData.get("startsAt") ?? ""));
  const endsAt = new Date(String(formData.get("endsAt") ?? ""));
  if (!title || !delivery || !location || Number.isNaN(startsAt.getTime()) || Number.isNaN(endsAt.getTime())) {
    return;
  }
  const cutoffRaw = String(formData.get("cutoffAt") ?? "");
  const cutoffAt = cutoffRaw ? new Date(cutoffRaw) : null;
  const capacityRaw = String(formData.get("capacity") ?? "");
  const capacity = capacityRaw ? Number(capacityRaw) : null;
  await prisma.courseSession.create({
    data: {
      title,
      delivery,
      location,
      startsAt,
      endsAt,
      cutoffAt: cutoffAt && !Number.isNaN(cutoffAt.getTime()) ? cutoffAt : null,
      instructor: String(formData.get("instructor") ?? "").trim() || null,
      capacity: capacity && Number.isFinite(capacity) ? capacity : null,
      placesLeft: capacity && Number.isFinite(capacity) ? capacity : null,
      confirmed: formData.get("confirmed") === "on",
    },
  });
  revalidatePath("/admin/schedule");
  revalidatePath("/schedule");
}

export async function setSessionConfirmed(formData: FormData) {
  await requireAdminActor();
  const id = z.string().cuid().safeParse(formData.get("sessionId"));
  if (!id.success) {
    return;
  }
  const current = await prisma.courseSession.findUnique({
    where: { id: id.data },
    select: { confirmed: true },
  });
  if (!current) {
    return;
  }
  await prisma.courseSession.update({
    where: { id: id.data },
    data: { confirmed: !current.confirmed },
  });
  revalidatePath("/admin/schedule");
  revalidatePath("/schedule");
}

export async function updateSessionOffer(formData: FormData) {
  await requireAdminActor();
  const id = z.string().cuid().safeParse(formData.get("sessionId"));
  if (!id.success) {
    return;
  }
  const session = await prisma.courseSession.findUnique({ where: { id: id.data } });
  if (!session) {
    return;
  }
  const feeCents = randsToCents(String(formData.get("feeRand") ?? ""));
  const vat = z.enum(["INCLUDED", "EXCLUDED"]).safeParse(formData.get("vatTreatment"));
  const refundTerms = String(formData.get("refundTerms") ?? "").trim();
  const examIncluded = formData.get("examIncluded") === "on";
  const publish = formData.get("checkoutEnabled") === "on";
  if (publish) {
    if (!session.confirmed || !feeCents || !vat.success || refundTerms.length < 20) {
      return;
    }
    if (session.capacity == null || session.placesLeft == null || session.capacity < 1) {
      return;
    }
  }
  await prisma.courseSession.update({
    where: { id: session.id },
    data: {
      feeCents,
      vatTreatment: vat.success ? vat.data : null,
      examIncluded,
      refundTerms: refundTerms || null,
      checkoutEnabled: publish,
    },
  });
  revalidatePath("/admin/schedule");
  revalidatePath(`/admin/schedule/${session.id}`);
  revalidatePath("/schedule");
  revalidatePath(`/schedule/${session.id}`);
}

export async function releaseInvoiceSeat(formData: FormData) {
  await requireAdminActor();
  const id = z.string().cuid().safeParse(formData.get("registrationId"));
  if (!id.success) {
    return;
  }
  await prisma.$transaction(async (tx) => {
    const changed = await tx.registration.updateMany({
      where: { id: id.data, status: "INVOICE_REQUESTED" },
      data: { status: "CANCELLED" },
    });
    if (changed.count !== 1) {
      return;
    }
    const registration = await tx.registration.findUnique({ where: { id: id.data } });
    if (!registration) {
      return;
    }
    await tx.courseSession.update({
      where: { id: registration.sessionId },
      data: { placesLeft: { increment: 1 } },
    });
  });
  revalidatePath("/admin/registrations");
  revalidatePath("/schedule");
}
