import "server-only";

import { Resend } from "resend";

export type ResendSendResult = { ok: true } | { ok: false; reason: string };

const VERIFIED_MAIL_DOMAIN = "intelli-africa.com";
const DEFAULT_FROM = `IntelliAfrica Academy <noreply@${VERIFIED_MAIL_DOMAIN}>`;

function cleanEnv(value: string | undefined) {
  return (value ?? "").trim().replace(/^['"]+|['"]+$/g, "").trim();
}

function firstEnv(...keys: string[]) {
  for (const key of keys) {
    const value = cleanEnv(process.env[key]);
    if (value) {
      return value;
    }
  }
  return "";
}

function extractEmail(from: string) {
  const angled = from.match(/<([^>]+)>/);
  return (angled?.[1] ?? from).trim();
}

function mailDomain(email: string) {
  return email.split("@").at(-1)?.replace(/>/g, "").trim().toLowerCase() ?? "";
}

function normalizeFrom(from: string) {
  if (!from) {
    return DEFAULT_FROM;
  }
  const email = extractEmail(from);
  if (mailDomain(email) === VERIFIED_MAIL_DOMAIN) {
    return from.includes("<") ? from : `IntelliAfrica Academy <${email}>`;
  }
  return DEFAULT_FROM;
}

function getResendConfig() {
  const apiKey = firstEnv("RESEND_API_KEY");
  const from = normalizeFrom(firstEnv("RESEND_FROM", "EMAIL_FROM", "MAIL_FROM", "FROM"));
  return {
    apiKey,
    from,
    to: firstEnv("CONTACT_TO_EMAIL", "CONTACT_EMAIL", "CONTACT_TO"),
  };
}

export function missingResendConfig() {
  if (getResendConfig().apiKey) {
    return "";
  }
  return "Email sending is not configured on this server.";
}

export function isResendConfigured() {
  return Boolean(getResendConfig().apiKey);
}

export function isOtpEmailConfigured() {
  return isResendConfigured();
}

export function isContactEmailConfigured() {
  const { to } = getResendConfig();
  return isResendConfigured() && Boolean(to);
}

export function missingContactEmailConfig() {
  if (!isResendConfigured()) {
    return "Email sending is not configured on this server.";
  }
  if (!getResendConfig().to) {
    return "No contact inbox is set.";
  }
  return "";
}

function publicResendReason(message: string) {
  const text = message.trim();
  if (/not verified/i.test(text) || /testing emails/i.test(text)) {
    return "Resend rejected the From address. Send from an address at intelli-africa.com (for example noreply@intelli-africa.com), not a subdomain or Gmail.";
  }
  return text || "Could not send the email.";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function sendMail({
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
    return { ok: false, reason: "Email sending is not configured on this server." };
  }
  if (!to) {
    return { ok: false, reason: "No recipient address is set." };
  }

  const sender = from || DEFAULT_FROM;
  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: sender,
      to: [to],
      ...(replyTo ? { replyTo } : {}),
      subject,
      text,
      html: html ?? `<p>${escapeHtml(text).replace(/\n/g, "<br />")}</p>`,
    });
    if (error) {
      const fromDomain = sender.split("@").at(-1)?.replace(">", "") ?? "";
      console.error("[resend]", { fromDomain, error });
      return { ok: false, reason: publicResendReason(error.message) };
    }
    return { ok: true };
  } catch (error) {
    console.error("[resend]", error);
    return { ok: false, reason: "Could not send the email." };
  }
}

export async function sendResendEmail(input: {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}) {
  return sendMail(input);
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
  return sendMail({ to, subject, text });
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
    return { ok: false, reason: "No contact inbox is set." };
  }

  return sendMail({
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
  return sendAccountOtpEmail({
    fullName,
    email: to,
    otpCode,
    purpose,
  });
}

export async function sendAccountOtpEmail({
  fullName,
  email,
  otpCode,
  purpose,
}: {
  fullName: string;
  email: string;
  otpCode: string;
  purpose: "verify" | "reset";
}): Promise<ResendSendResult> {
  const verifying = purpose === "verify";
  const subject = verifying
    ? "Your IntelliAfrica verification code"
    : "Your IntelliAfrica password reset code";
  const intro = verifying
    ? "Use this code to verify your IntelliAfrica account."
    : "Use this code to reset your IntelliAfrica password.";
  const name = fullName.trim() || "there";

  return sendMail({
    to: email,
    subject,
    text: [
      `Hello ${name},`,
      "",
      intro,
      "",
      otpCode,
      "",
      "This code expires in 10 minutes.",
      "",
      "If you did not ask for this, you can ignore the email.",
    ].join("\n"),
    html: `
      <p>Hello ${escapeHtml(name)},</p>
      <p>${escapeHtml(intro)}</p>
      <p style="font-size:28px;letter-spacing:6px;font-weight:700;">${escapeHtml(otpCode)}</p>
      <p>This code expires in 10 minutes.</p>
      <p>If you did not ask for this, you can ignore the email.</p>
    `,
  });
}

export async function sendTrainingRequestAlert(
  params: Record<string, string>,
): Promise<ResendSendResult> {
  const { to } = getResendConfig();
  if (!to) {
    return { ok: false, reason: "No contact inbox is set." };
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

  return sendMail({
    to,
    ...(params.email ? { replyTo: params.email } : {}),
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
  const name = fullName.trim() || "there";
  const quoteLine = `${amount} ${currency}`.trim();
  const note = message?.trim() ?? "";

  return sendMail({
    to,
    subject: `[IntelliAfrica] Quote for ${courseTitle}`,
    text: [
      `Hello ${name},`,
      "",
      `Here is a quote for ${courseTitle}: ${quoteLine}.`,
      note ? "" : null,
      note || null,
      "",
      "This quote is from IntelliAfrica Academy.",
    ]
      .filter((line) => line !== null)
      .join("\n"),
    html: `
      <p>Hello ${escapeHtml(name)},</p>
      <p>Here is a quote for <strong>${escapeHtml(courseTitle)}</strong>: ${escapeHtml(quoteLine)}.</p>
      ${note ? `<p>${escapeHtml(note).replace(/\n/g, "<br />")}</p>` : ""}
      <p>This quote is from IntelliAfrica Academy.</p>
    `,
  });
}
