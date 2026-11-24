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

export function missingResendConfig() {
  const { apiKey } = getResendConfig();
  if (!apiKey) {
    return "Missing RESEND_API_KEY.";
  }
  return "";
}

export function isResendConfigured() {
  return !missingResendConfig();
}

export function isContactEmailConfigured() {
  const { apiKey, to } = getResendConfig();
  return Boolean(apiKey && to);
}

export function missingContactEmailConfig() {
  const { apiKey, to } = getResendConfig();
  if (!apiKey) {
    return "Missing RESEND_API_KEY.";
  }
  if (!to) {
    return "Missing CONTACT_TO_EMAIL.";
  }
  return "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function sendResendEmail({
  to,
  subject,
  text,
  html,
  replyTo,
}: {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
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
      html,
      replyTo,
    });

    if (error) {
      console.error("[resend]", error);
      return { ok: false, reason: error.message };
    }
    return { ok: true };
  } catch (error) {
    console.error("[resend]", error);
    return { ok: false, reason: "Could not send the email." };
  }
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
  const { to } = getResendConfig();
  if (!to) {
    return { ok: false, reason: "CONTACT_TO_EMAIL is not configured." };
  }

  return sendResendEmail({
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
  return sendResendEmail({ to, subject, text });
}

export async function sendOtpEmail({
  to,
  fullName,
  otpCode,
  purpose,
}: {
  to: string;
  fullName: string;
  otpCode: string;
  purpose: "verify" | "reset";
}): Promise<ResendSendResult> {
  const isVerify = purpose === "verify";
  const subject = isVerify
    ? "Your IntelliAfrica verification code"
    : "Your IntelliAfrica password reset code";
  const intro = isVerify
    ? "Use this code to verify your IntelliAfrica account."
    : "Use this code to reset your IntelliAfrica password.";
  const text = [
    `Hi ${fullName},`,
    "",
    intro,
    "",
    `Your code is: ${otpCode}`,
    "",
    "This code expires shortly. If you did not request it, you can ignore this email.",
    "",
    "IntelliAfrica",
  ].join("\n");

  return sendResendEmail({
    to,
    subject,
    text,
    html: `
      <p>Hi ${escapeHtml(fullName)},</p>
      <p>${escapeHtml(intro)}</p>
      <p style="font-size:28px;font-weight:700;letter-spacing:0.12em">${escapeHtml(otpCode)}</p>
      <p>This code expires shortly. If you did not request it, you can ignore this email.</p>
      <p>IntelliAfrica</p>
    `,
  });
}

export async function sendTrainingRequestAlert(
  params: Record<string, string>,
): Promise<ResendSendResult> {
  const { to } = getResendConfig();
  if (!to) {
    return { ok: false, reason: "CONTACT_TO_EMAIL is not configured." };
  }

  const rows = [
    ["Request ID", params.request_id],
    ["Course", params.course_title],
    ["Name", params.full_name],
    ["Email", params.email],
    ["Phone", params.phone],
    ["Organisation", params.organization],
    ["Country", params.country],
    ["Training type", params.training_type],
    ["Preferred date", params.preferred_date],
    ["Preferred location", params.preferred_location],
    ["Participants", params.number_of_participants],
    ["Experience level", params.experience_level],
    ["Submitted at", params.submitted_at],
  ];

  const text = [
    "New training request",
    "",
    ...rows.map(([label, value]) => `${label}: ${value || "—"}`),
    "",
    "Message:",
    params.message || "—",
  ].join("\n");

  return sendResendEmail({
    to,
    replyTo: params.email || undefined,
    subject: `[IntelliAfrica] Training request: ${params.course_title || "Course"}`,
    text,
    html: `
      <p><strong>New training request</strong></p>
      <ul>
        ${rows
          .map(
            ([label, value]) =>
              `<li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value || "—")}</li>`,
          )
          .join("")}
      </ul>
      <p><strong>Message</strong></p>
      <p>${escapeHtml(params.message || "—").replace(/\n/g, "<br />")}</p>
    `,
  });
}

export async function sendQuoteEmail({
  to,
  fullName,
  courseTitle,
  amount,
  currency,
  message,
}: {
  to: string;
  fullName: string;
  courseTitle: string;
  amount: string;
  currency: string;
  message?: string | null;
}): Promise<ResendSendResult> {
  const text = [
    `Hi ${fullName},`,
    "",
    `Here is a quotation for ${courseTitle}.`,
    "",
    `Amount: ${amount} ${currency}`,
    message ? "" : null,
    message || null,
    "",
    "Reply to this email if you have questions.",
    "",
    "IntelliAfrica",
  ]
    .filter((line) => line !== null)
    .join("\n");

  return sendResendEmail({
    to,
    subject: `Quotation for ${courseTitle}`,
    text,
    html: `
      <p>Hi ${escapeHtml(fullName)},</p>
      <p>Here is a quotation for <strong>${escapeHtml(courseTitle)}</strong>.</p>
      <p><strong>Amount:</strong> ${escapeHtml(amount)} ${escapeHtml(currency)}</p>
      ${
        message
          ? `<p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>`
          : ""
      }
      <p>Reply to this email if you have questions.</p>
      <p>IntelliAfrica</p>
    `,
  });
}
