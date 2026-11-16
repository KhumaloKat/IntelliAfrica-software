"use server";

import { contactMessageSchema } from "@/lib/admin/schemas";
import type { ContactFormState } from "@/lib/contact/form-state";
import { prisma } from "@/lib/db";
import {
  isContactEmailConfigured,
  sendContactEmail,
} from "@/lib/email/resend";

export async function submitContactMessage(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const parsed = contactMessageSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please complete all required fields with valid details.",
    };
  }

  try {
    await prisma.contactMessage.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email.trim().toLowerCase(),
        subject: parsed.data.subject,
        message: parsed.data.message,
        status: "NEW",
      },
    });
  } catch (error) {
    console.error("[submitContactMessage]", error);
    return {
      status: "error",
      message: "Your message could not be sent. Please try again shortly.",
    };
  }

  if (isContactEmailConfigured()) {
    const mail = await sendContactEmail({
      name: parsed.data.name,
      email: parsed.data.email.trim().toLowerCase(),
      subject: parsed.data.subject,
      message: parsed.data.message,
    });
    if (!mail.ok) {
      console.error("[submitContactMessage] email", mail.reason);
    }
  }

  return {
    status: "success",
    message:
      "Thank you. Your enquiry has been received. Our team will contact you using the details provided.",
  };
}
