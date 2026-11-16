"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import type { ContactFormState } from "@/lib/contact/form-state";
import { prisma } from "@/lib/db";
import { isContactEmailConfigured, sendContactEmail, sendPlainEmail } from "@/lib/email/resend";
import { formatZar } from "@/lib/payments/money";
import { payfastConfig } from "@/lib/payments/payfast";

const received =
  "Thank you. Your invoice request has been received. Our team will contact you using the details provided.";

const detailsSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email(),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  organisation: z.string().trim().max(120).optional().or(z.literal("")),
  consent: z.literal("on"),
});

async function openSession(sessionId: string) {
  const session = await prisma.courseSession.findUnique({ where: { id: sessionId } });
  if (!session || !session.confirmed || !session.checkoutEnabled) {
    return { ok: false as const, message: "This session is not open for registration." };
  }
  if (
    session.feeCents == null ||
    session.feeCents <= 0 ||
    !session.vatTreatment ||
    session.examIncluded == null ||
    !session.refundTerms
  ) {
    return { ok: false as const, message: "This session is not open for registration." };
  }
  if (session.cutoffAt && session.cutoffAt.getTime() < Date.now()) {
    return { ok: false as const, message: "Registration for this session has closed." };
  }
  if (session.placesLeft == null || session.placesLeft <= 0) {
    return { ok: false as const, message: "This session is full." };
  }
  return { ok: true as const, session };
}

function readDetails(formData: FormData) {
  if (String(formData.get("companyWebsite") ?? "").trim()) {
    return { ok: false as const, spam: true as const, message: received };
  }
  if (formData.get("consent") !== "on") {
    return { ok: false as const, spam: false as const, message: "Consent is required before registration can continue." };
  }
  const parsed = detailsSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    organisation: formData.get("organisation"),
    consent: formData.get("consent"),
  });
  if (!parsed.success) {
    return { ok: false as const, spam: false as const, message: "Please complete all required fields with valid details." };
  }
  return { ok: true as const, data: parsed.data };
}

export async function requestInvoice(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const sessionId = String(formData.get("sessionId") ?? "");
  const details = readDetails(formData);
  if (!details.ok) {
    return details.spam
      ? { status: "success", message: received }
      : { status: "error", message: details.message };
  }
  const opened = await openSession(sessionId);
  if (!opened.ok) {
    return { status: "error", message: opened.message };
  }
  const session = opened.session;

  try {
    await prisma.$transaction(async (tx) => {
      const held = await tx.courseSession.updateMany({
        where: {
          id: session.id,
          checkoutEnabled: true,
          confirmed: true,
          placesLeft: { gt: 0 },
        },
        data: { placesLeft: { decrement: 1 } },
      });
      if (held.count !== 1) {
        throw new Error("full");
      }
      await tx.registration.create({
        data: {
          sessionId: session.id,
          name: details.data.name,
          email: details.data.email.trim().toLowerCase(),
          phone: details.data.phone?.trim() || null,
          organisation: details.data.organisation?.trim() || null,
          consent: true,
          status: "INVOICE_REQUESTED",
          amountCents: session.feeCents!,
          vatTreatment: session.vatTreatment!,
          examIncluded: session.examIncluded!,
        },
      });
    });
  } catch (error) {
    console.error("[requestInvoice]", error);
    return { status: "error", message: "This session is full or could not be reserved. Please try again." };
  }

  const summary = [
    `Session: ${session.title}`,
    `Fee: ${formatZar(session.feeCents!)} (VAT ${session.vatTreatment === "INCLUDED" ? "included" : "excluded"})`,
    `Exam voucher included: ${session.examIncluded ? "yes" : "no"}`,
    `Refund rule: ${session.refundTerms}`,
    `Name: ${details.data.name}`,
    `Email: ${details.data.email}`,
  ].join("\n");

  if (isContactEmailConfigured()) {
    await sendContactEmail({
      name: details.data.name,
      email: details.data.email,
      subject: "Invoice request",
      message: summary,
    });
  }
  const learner = await sendPlainEmail({
    to: details.data.email.trim().toLowerCase(),
    subject: `Invoice request: ${session.title}`,
    text: `${received}\n\n${summary}`,
  });
  if (!learner.ok) {
    console.error("[requestInvoice] learner email", learner.reason);
  }

  return { status: "success", message: received };
}

export async function startCardPayment(formData: FormData) {
  const sessionId = String(formData.get("sessionId") ?? "");
  if (!payfastConfig().configured) {
    redirect(`/schedule/${sessionId}?notice=gateway`);
  }
  const details = readDetails(formData);
  if (!details.ok) {
    redirect(`/schedule/${sessionId}?notice=${details.spam ? "received" : "details"}`);
  }
  const opened = await openSession(sessionId);
  if (!opened.ok) {
    redirect(`/schedule/${sessionId}?notice=closed`);
  }
  const session = opened.session;
  const registration = await prisma.registration.create({
    data: {
      sessionId: session.id,
      name: details.data.name,
      email: details.data.email.trim().toLowerCase(),
      phone: details.data.phone?.trim() || null,
      organisation: details.data.organisation?.trim() || null,
      consent: true,
      status: "PENDING_PAYMENT",
      amountCents: session.feeCents!,
      vatTreatment: session.vatTreatment!,
      examIncluded: session.examIncluded!,
    },
  });
  redirect(`/schedule/${session.id}/pay/${registration.id}`);
}
