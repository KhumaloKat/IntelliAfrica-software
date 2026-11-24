import "server-only";

import { missingOtpEmailConfig } from "@/lib/email/config";
import { sendOtpEmail } from "@/lib/email/resend";

type OtpMailInput = {
  fullName: string;
  email: string;
  otpCode: string;
};

export type OtpSendResult = { sent: boolean; reason?: string };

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

  const result = await sendOtpEmail({
    to: input.email,
    fullName: input.fullName,
    otpCode: input.otpCode,
    purpose: "verify",
  });

  if (!result.ok) {
    logDevOtp("verify", input.email, input.otpCode);
    return { sent: false, reason: result.reason };
  }
  return { sent: true };
}

export async function sendPasswordResetOtp(input: OtpMailInput): Promise<OtpSendResult> {
  const missing = missingOtpEmailConfig();
  if (missing) {
    logDevOtp("reset", input.email, input.otpCode);
    return { sent: false, reason: missing };
  }

  const result = await sendOtpEmail({
    to: input.email,
    fullName: input.fullName,
    otpCode: input.otpCode,
    purpose: "reset",
  });

  if (!result.ok) {
    logDevOtp("reset", input.email, input.otpCode);
    return { sent: false, reason: result.reason };
  }
  return { sent: true };
}
