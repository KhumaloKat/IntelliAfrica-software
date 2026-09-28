import "server-only";

import { getEmailJsPublicConfig } from "@/lib/emailjs/config";

export function getEmailServiceConfig() {
  const publicConfig = getEmailJsPublicConfig();
  return {
    serviceId:
      process.env.EMAILJS_SERVICE_ID || publicConfig.serviceId,
    publicKey:
      process.env.EMAILJS_PUBLIC_KEY || publicConfig.publicKey,
    privateKey: process.env.EMAILJS_PRIVATE_KEY ?? "",
    otpTemplateId:
      process.env.EMAILJS_OTP_TEMPLATE_ID ||
      process.env.NEXT_PUBLIC_EMAILJS_OTP_TEMPLATE_ID ||
      "",
    resetTemplateId:
      process.env.EMAILJS_RESET_TEMPLATE_ID ||
      process.env.NEXT_PUBLIC_EMAILJS_RESET_TEMPLATE_ID ||
      "",
    trainingTemplateId: publicConfig.templateId,
  };
}

export function missingOtpEmailConfig() {
  const config = getEmailServiceConfig();
  if (!config.serviceId) {
    return "Missing EMAILJS_SERVICE_ID (or NEXT_PUBLIC_EMAILJS_SERVICE_ID).";
  }
  if (!config.publicKey) {
    return "Missing EMAILJS_PUBLIC_KEY (or NEXT_PUBLIC_EMAILJS_PUBLIC_KEY).";
  }
  if (!config.otpTemplateId) {
    return "Missing EMAILJS_OTP_TEMPLATE_ID (the Verify template, not the Contact Us template).";
  }
  if (process.env.NODE_ENV === "production" && !config.privateKey) {
    return "Missing EMAILJS_PRIVATE_KEY. Vercel cannot use the EmailJS dashboard Test It flow; add the private key from Account → Security.";
  }
  return "";
}

export function isOtpEmailConfigured() {
  return !missingOtpEmailConfig();
}
