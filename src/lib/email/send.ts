import "server-only";

import emailjs, { EmailJSResponseStatus } from "@emailjs/nodejs";
import { getEmailServiceConfig } from "@/lib/email/config";

type EmailJsPayload = {
  templateId: string;
  params: Record<string, string>;
};

export type EmailSendResult =
  | { ok: true }
  | { ok: false; reason: string };

function publicReason(status: number, text: string) {
  const detail = text.replace(/\s+/g, " ").trim().slice(0, 180);
  if (status === 401 || status === 403) {
    return `EmailJS ${status}: API blocked for server sends. Enable Account → Security → “Allow EmailJS API for non-browser applications”, turn on “Use Private Key”, and set EMAILJS_PRIVATE_KEY on Vercel.`;
  }
  if (status === 412) {
    return `EmailJS ${status}: Gmail needs “Send email on your behalf”. Disconnect Gmail in EmailJS, revoke EmailJS in Google Account connections, then reconnect.`;
  }
  return detail ? `EmailJS ${status}: ${detail}` : `EmailJS request failed (${status}).`;
}

export async function sendEmailJsTemplate({
  templateId,
  params,
}: EmailJsPayload): Promise<EmailSendResult> {
  const config = getEmailServiceConfig();
  if (!config.serviceId || !config.publicKey || !templateId) {
    return { ok: false, reason: "Email service is not configured." };
  }

  try {
    await emailjs.send(config.serviceId, templateId, params, {
      publicKey: config.publicKey,
      privateKey: config.privateKey || undefined,
    });
    return { ok: true };
  } catch (error) {
    if (error instanceof EmailJSResponseStatus) {
      console.error("[emailjs]", error.status, error.text);
      return { ok: false, reason: publicReason(error.status, error.text) };
    }
    console.error("[emailjs]", error);
    return { ok: false, reason: "Could not reach EmailJS from the server." };
  }
}
