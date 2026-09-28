import { z } from "zod";

export const TRAINING_TYPES = [
  "Individual",
  "Corporate / Group",
  "Custom / On-site",
] as const;

export const EXPERIENCE_LEVELS = [
  "Beginner",
  "Some experience",
  "Licensed / professional",
] as const;

export const createEnrollmentRequestSchema = z.object({
  courseId: z.string().cuid(),
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.email("Enter a valid email address."),
  phone: z.string().trim().min(7, "Enter a valid phone number.").max(40),
  organization: z.string().trim().max(160).optional().or(z.literal("")),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  trainingType: z.enum(TRAINING_TYPES),
  preferredDate: z.string().optional().or(z.literal("")),
  preferredLocation: z.string().trim().max(160).optional().or(z.literal("")),
  numberOfParticipants: z.coerce.number().int().min(1).max(500),
  experienceLevel: z.enum(EXPERIENCE_LEVELS).optional().or(z.literal("")),
  message: z.string().trim().max(4000).optional().or(z.literal("")),
  website: z.string().max(0).optional().or(z.literal("")),
});

export const updateEnrollmentRequestStatusSchema = z.object({
  requestId: z.string().cuid(),
  status: z.enum(["CONTACTED", "ARCHIVED"]),
});

export const enrollmentRequestNoteSchema = z.object({
  requestId: z.string().cuid(),
  adminNotes: z.string().trim().min(1).max(4000),
});

export const sendEnrollmentQuoteSchema = z.object({
  requestId: z.string().cuid(),
  quoteAmount: z.coerce.number().positive().max(10_000_000),
  quoteCurrency: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{3}$/, "Use a 3-letter currency code such as ZAR."),
  quoteMessage: z.string().trim().max(4000).optional().or(z.literal("")),
});

export const enrollmentRequestIdSchema = z.object({
  requestId: z.string().cuid(),
});

