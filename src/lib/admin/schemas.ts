import { z } from "zod";

export const idSchema = z.string().cuid();

export const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "Enter a valid slug.")
  .max(80, "Slug is too long.")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens.");

const textList = z
  .array(z.string().trim().min(1).max(300))
  .min(1, "Add at least one item.")
  .max(20);

export const courseInputSchema = z.object({
  title: z.string().trim().min(3).max(160),
  slug: slugSchema,
  shortDescription: z.string().trim().min(10).max(400),
  description: z.string().trim().min(20).max(12000),
  overview: z.string().trim().min(20).max(12000),
  categoryId: z.string().cuid(),
  image: z.string().trim().min(1).max(500),
  previewVideoUrl: z.string().trim().max(1000).optional().or(z.literal("")),
  level: z.string().trim().max(80).optional().or(z.literal("")),
  platform: z.string().trim().max(80).optional().or(z.literal("")),
  durationLabel: z.string().trim().max(80).optional().or(z.literal("")),
  deliveryLabel: z.string().trim().max(120).optional().or(z.literal("")),
  credentialOwner: z.string().trim().max(160).optional().or(z.literal("")),
  claimType: z.enum(["INTELLIAFRICA_COMPLETION", "INDEPENDENT_PREP", "AUTHORISED"]),
  learningOutcomes: textList,
  industryApplications: textList,
  requirements: textList,
  targetAudience: textList,
  published: z.boolean(),
});

export const updateCourseInputSchema = courseInputSchema.extend({
  courseId: idSchema,
});

export const moduleInputSchema = z.object({
  courseId: idSchema,
  title: z.string().trim().min(3).max(160),
  description: z.string().trim().max(2000).optional().or(z.literal("")),
  sortOrder: z.coerce.number().int().min(1).max(999),
});

export const updateModuleInputSchema = moduleInputSchema.extend({
  moduleId: idSchema,
});

export const lessonInputSchema = z
  .object({
    moduleId: idSchema,
    title: z.string().trim().min(3).max(160),
    description: z.string().trim().max(2000).optional().or(z.literal("")),
    content: z.string().trim().max(20000).optional().or(z.literal("")),
    mediaType: z.enum(["VIDEO", "PDF_SLIDES"]).default("VIDEO"),
    videoUrl: z.string().trim().max(1000).optional().or(z.literal("")),
    pdfUrl: z.string().trim().max(1000).optional().or(z.literal("")),
    pdfPageCount: z.preprocess((value) => {
      if (value === "" || value === null || value === undefined) {
        return undefined;
      }
      return value;
    }, z.coerce.number().int().min(1).max(500).optional()),
    sortOrder: z.coerce.number().int().min(1).max(999),
    published: z.boolean(),
  })
  .superRefine((data, ctx) => {
    if (data.mediaType === "PDF_SLIDES" && !data.pdfUrl?.trim()) {
      ctx.addIssue({
        code: "custom",
        path: ["pdfUrl"],
        message: "Enter a Cloudinary PDF URL for slide lessons.",
      });
    }
  });

export const updateLessonInputSchema = lessonInputSchema.extend({
  lessonId: idSchema,
});

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email(),
  subject: z.string().trim().min(3).max(160),
  message: z.string().trim().min(10).max(4000),
});

const optionalReportsToId = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? value : null))
  .pipe(z.union([idSchema, z.null()]));

export const teamMemberInputSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: slugSchema,
  kind: z.enum(["PERSON", "DEPARTMENT"]),
  role: z.string().trim().min(2).max(120),
  image: z.string().trim().max(500),
  bio: z.string().trim().max(2000).optional().or(z.literal("")),
  sortOrder: z.coerce.number().int().min(0).max(999),
  reportsToId: optionalReportsToId,
});

export const updateTeamMemberInputSchema = teamMemberInputSchema.extend({
  memberId: idSchema,
});
