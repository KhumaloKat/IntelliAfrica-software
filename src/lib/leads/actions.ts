"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";
import type { ContactFormState } from "@/lib/contact/form-state";
import { isContactEmailConfigured, sendContactEmail } from "@/lib/email/resend";

const kindSchema = z.enum(["GENERAL", "CORPORATE", "EXECUTIVE", "CONSULTING", "PARTNERSHIP", "SOFTWARE"]);

const leadSchema = z.object({
  kind: kindSchema,
  name: z.string().trim().min(2).max(80),
  email: z.email(),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  organisation: z.string().trim().max(120).optional().or(z.literal("")),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(10).max(4000),
  consent: z.literal("on"),
  source: z.string().trim().max(80).optional().or(z.literal("")),
  details: z.string().trim().max(4000).optional().or(z.literal("")),
});

const received =
  "Thank you. Your enquiry has been received. Our team will contact you using the details provided.";

export async function submitLead(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  if (String(formData.get("companyWebsite") ?? "").trim()) {
    return { status: "success", message: received };
  }

  const kind = String(formData.get("kind") ?? "GENERAL");
  const organisation = String(formData.get("organisation") ?? "").trim();
  if ((kind === "CORPORATE" || kind === "CONSULTING" || kind === "PARTNERSHIP" || kind === "SOFTWARE") && organisation.length < 2) {
    return { status: "error", message: "Enter the organisation name." };
  }
  if (formData.get("consent") !== "on") {
    return { status: "error", message: "Consent is required before the enquiry can be sent." };
  }

  const detailLines = [
    ["Industry", formData.get("industry")],
    ["Training topic", formData.get("topic")],
    ["Audience", formData.get("audience")],
    ["Learners", formData.get("learners")],
    ["Location", formData.get("location")],
    ["Modality", formData.get("modality")],
    ["Preferred dates", formData.get("dates")],
    ["Budget band", formData.get("budget")],
    ["Procurement", formData.get("procurement")],
    ["Role", formData.get("role")],
    ["Service", formData.get("service")],
    ["Scale", formData.get("scale")],
    ["Preferred kickoff", formData.get("kickoff")],
    ["Preferred contact", formData.get("contactMethod")],
  ]
    .map(([label, value]) => [label, String(value ?? "").trim()] as const)
    .filter(([, value]) => value.length > 0)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  const text = (value: FormDataEntryValue | null) => (typeof value === "string" ? value : "");

  const parsed = leadSchema.safeParse({
    kind,
    name: formData.get("name"),
    email: formData.get("email"),
    phone: text(formData.get("phone")),
    organisation,
    country: text(formData.get("country")),
    message: formData.get("message"),
    consent: formData.get("consent"),
    source: text(formData.get("source")),
    details: detailLines,
  });

  if (!parsed.success) {
    return { status: "error", message: "Please complete all required fields with valid details." };
  }

  const subject = `${parsed.data.kind[0]}${parsed.data.kind.slice(1).toLowerCase()} enquiry`;
  const body = [parsed.data.message, parsed.data.details].filter(Boolean).join("\n\n");

  try {
    await prisma.lead.create({
      data: {
        kind: parsed.data.kind,
        name: parsed.data.name,
        email: parsed.data.email.trim().toLowerCase(),
        phone: parsed.data.phone?.trim() || null,
        organisation: parsed.data.organisation?.trim() || null,
        country: parsed.data.country?.trim() || null,
        message: parsed.data.message,
        details: parsed.data.details?.trim() || null,
        consent: true,
        source: parsed.data.source?.trim() || null,
      },
    });
  } catch (error) {
    console.error("[submitLead] lead", error);
  }

  try {
    await prisma.contactMessage.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email.trim().toLowerCase(),
        subject,
        message: body,
        status: "NEW",
      },
    });
  } catch (error) {
    console.error("[submitLead] message", error);
    return { status: "error", message: "Your enquiry could not be sent. Please try again shortly." };
  }

  if (isContactEmailConfigured()) {
    const mail = await sendContactEmail({
      name: parsed.data.name,
      email: parsed.data.email.trim().toLowerCase(),
      subject,
      message: body,
    });
    if (!mail.ok) {
      console.error("[submitLead] email", mail.reason);
    }
  }

  return { status: "success", message: received };
}
