import emailjs from "@emailjs/browser";
import { getEmailJsPublicConfig } from "@/lib/emailjs/config";

export async function sendTrainingRequestNotification(
  params: Record<string, string>,
) {
  const config = getEmailJsPublicConfig();
  if (!config.serviceId || !config.templateId || !config.publicKey) {
    throw new Error("Email notification is not configured.");
  }

  await emailjs.send(config.serviceId, config.templateId, params, {
    publicKey: config.publicKey,
  });
}
