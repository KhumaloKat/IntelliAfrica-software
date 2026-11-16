import "server-only";

import { Resend } from "resend";

export type ResendSendResult = { ok: true } | { ok: false; reason: string };

function getResendConfig() {
  return {
    apiKey: process.env.RESEND_API_KEY?.trim() ?? "",
    from:
      process.env.RESEND_FROM?.trim() ||
      "IntelliAfrica <noreply@intelliafricadrone.co.za>",
    to: process.env.CONTACT_TO_EMAIL?.trim() ?? "",
  };
}

export function isContactEmailConfigured() {
  const { apiKey, to } = getResendConfig();
  return Boolean(apiKey && to);
}

export async function sendContactEmail({
  name,
  email,
  subject,
  message,
}: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<ResendSendResult> {
  const { apiKey, from, to } = getResendConfig();
  if (!apiKey || !to) {
    return { ok: false, reason: "Resend is not configured." };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `[IntelliAfrica] ${subject}`,
      text: [
        `New contact message from ${name} <${email}>`,
        "",
        `Subject: ${subject}`,
        "",
        message,
      ].join("\n"),
      html: `
        <p><strong>New contact message</strong></p>
        <p><strong>Name:</strong> ${escapeHtml(name)}<br />
        <strong>Email:</strong> ${escapeHtml(email)}<br />
        <strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
    });

    if (error) {
      console.error("[resend] contact", error);
      return { ok: false, reason: error.message };
    }
    return { ok: true };
  } catch (error) {
    console.error("[resend] contact", error);
    return { ok: false, reason: "Could not send the contact email." };
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function sendPlainEmail({
  to,
  subject,
  text,
}: {
  to: string;
  subject: string;
  text: string;
}): Promise<ResendSendResult> {
  const { apiKey, from } = getResendConfig();
  if (!apiKey) {
    return { ok: false, reason: "Resend is not configured." };
  }
  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      subject,
      text,
    });
    if (error) {
      console.error("[resend] plain", error);
      return { ok: false, reason: error.message };
    }
    return { ok: true };
  } catch (error) {
    console.error("[resend] plain", error);
    return { ok: false, reason: "Could not send the email." };
  }
}
