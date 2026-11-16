import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isContactEmailConfigured, sendContactEmail, sendPlainEmail } from "@/lib/email/resend";
import { centsToPayfastAmount, formatZar } from "@/lib/payments/money";
import { payfastConfig, payfastSignature, payfastValidateUrl, signaturesMatch } from "@/lib/payments/payfast";

export async function POST(request: Request) {
  const config = payfastConfig();
  if (!config.configured) {
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  const body = await request.text();
  const params = new URLSearchParams(body);
  const received = params.get("signature") ?? "";
  const fields: Array<[string, string]> = [];
  for (const [key, value] of params.entries()) {
    if (key !== "signature") {
      fields.push([key, value]);
    }
  }
  const expected = payfastSignature(fields, config.passphrase);
  if (!received || !signaturesMatch(received, expected)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (params.get("merchant_id") !== config.merchantId) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (params.get("payment_status") !== "COMPLETE") {
    return NextResponse.json({ ok: true });
  }

  const registrationId = params.get("m_payment_id") ?? "";
  const registration = await prisma.registration.findUnique({
    where: { id: registrationId },
    include: { session: true },
  });
  if (!registration) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }
  if (registration.status === "PAID") {
    return NextResponse.json({ ok: true });
  }
  if (params.get("amount_gross") !== centsToPayfastAmount(registration.amountCents)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const validate = await fetch(payfastValidateUrl(config.mode), {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const verdict = (await validate.text()).trim();
  if (verdict !== "VALID") {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const seated = await prisma.$transaction(async (tx) => {
    const current = await tx.registration.findUnique({ where: { id: registration.id } });
    if (!current || current.status === "PAID") {
      return "already" as const;
    }
    const held = await tx.courseSession.updateMany({
      where: {
        id: current.sessionId,
        checkoutEnabled: true,
        placesLeft: { gt: 0 },
      },
      data: { placesLeft: { decrement: 1 } },
    });
    if (held.count !== 1) {
      await tx.registration.update({
        where: { id: current.id },
        data: { status: "REFUND_DUE", gatewayPaymentId: params.get("pf_payment_id") },
      });
      return "full" as const;
    }
    await tx.registration.update({
      where: { id: current.id },
      data: { status: "PAID", gatewayPaymentId: params.get("pf_payment_id") },
    });
    return "paid" as const;
  });

  const fee = formatZar(registration.amountCents);
  if (seated === "paid") {
    await sendPlainEmail({
      to: registration.email,
      subject: `Registration confirmed: ${registration.session.title}`,
      text: [
        `Your payment of ${fee} for ${registration.session.title} has been received.`,
        "A place is held on this session.",
        "Joining instructions will follow from the team.",
        `Refund rule: ${registration.session.refundTerms ?? ""}`,
      ].join("\n"),
    });
    if (isContactEmailConfigured()) {
      await sendContactEmail({
        name: registration.name,
        email: registration.email,
        subject: "Payment received",
        message: `${registration.session.title}\n${fee}\n${registration.email}`,
      });
    }
  }
  if (seated === "full") {
    await sendPlainEmail({
      to: registration.email,
      subject: `Payment received, session full: ${registration.session.title}`,
      text: `Your payment of ${fee} was received, but the session no longer has a place. The team will contact you about a refund.`,
    });
  }

  return NextResponse.json({ ok: true });
}
