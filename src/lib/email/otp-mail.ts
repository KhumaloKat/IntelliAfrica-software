import "server-only";

import {
  getEmailServiceConfig,
  missingOtpEmailConfig,
} from "@/lib/email/config";
import { sendEmailJsTemplate } from "@/lib/email/send";

type OtpMailInput = {
  fullName: string;
  email: string;
  otpCode: string;
};

export type OtpSendResult = { sent: boolean; reason?: string };

async function sendOtpMail(input: OtpMailInput, templateId: string) {
  return sendEmailJsTemplate({
    templateId,
    params: {
      full_name: input.fullName,
      email: input.email,
      to_email: input.email,
      otp_code: input.otpCode,
    },
  });
}

function logDevOtp(kind: string, email: string, otp: string) {
  if (process.env.NODE_ENV !== "production") {
    console.info(`[email:${kind}] OTP for ${email}: ${otp}`);
  }
}

export async function sendVerificationOtp(input: OtpMailInput): Promise<OtpSendResult> {
  const missing = missingOtpEmailConfig();
  if (missing) {
    logDevOtp("verify", input.email, input.otpCode);
    return { sent: false, reason: missing };
  }
  const config = getEmailServiceConfig();
  const result = await sendOtpMail(input, config.otpTemplateId);
  if (!result.ok) {
    logDevOtp("verify", input.email, input.otpCode);
    return { sent: false, reason: result.reason };
  }
  return { sent: true };
}

export async function sendPasswordResetOtp(input: OtpMailInput): Promise<OtpSendResult> {
  const config = getEmailServiceConfig();
  const templateId = config.resetTemplateId || config.otpTemplateId;
  const missing = missingOtpEmailConfig();
  if (missing && !templateId) {
    logDevOtp("reset", input.email, input.otpCode);
    return { sent: false, reason: missing };
  }
  if (!config.serviceId || !config.publicKey || !templateId) {
    logDevOtp("reset", input.email, input.otpCode);
    return { sent: false, reason: "Email service is not configured for password reset." };
  }
  const result = await sendOtpMail(input, templateId);
  if (!result.ok) {
    logDevOtp("reset", input.email, input.otpCode);
    return { sent: false, reason: result.reason };
  }
  return { sent: true };
}
