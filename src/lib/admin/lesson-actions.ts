"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  checkboxValue,
  firstZodError,
  requireAdminActor,
  type AdminFormState,
} from "@/lib/admin/action-utils";
import {
  idSchema,
  lessonInputSchema,
  updateLessonInputSchema,
} from "@/lib/admin/schemas";
import { prisma } from "@/lib/db";

function revalidateLessonPaths(courseId: string, moduleId: string, slug?: string) {
  revalidatePath(`/admin/courses/${courseId}/modules`);
  revalidatePath(`/admin/courses/${courseId}/modules/${moduleId}`);
  if (slug) {
    revalidatePath(`/courses/${slug}`);
    revalidatePath(`/student/courses/${slug}`);
  }
}

function lessonMediaFields(data: {
  mediaType: "VIDEO" | "PDF_SLIDES";
  videoUrl?: string;
  pdfUrl?: string;
  pdfPageCount?: number;
}) {
  const mediaType = data.mediaType;
  return {
    mediaType,
    videoUrl: mediaType === "VIDEO" ? data.videoUrl || null : null,
    pdfUrl: mediaType === "PDF_SLIDES" ? data.pdfUrl || null : null,
    pdfPageCount:
      mediaType === "PDF_SLIDES" ? data.pdfPageCount ?? null : null,
  };
}

export async function createLesson(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdminActor();
  const parsed = lessonInputSchema.safeParse({
    moduleId: formData.get("moduleId"),
    title: formData.get("title"),
    description: formData.get("description") || "",
    content: formData.get("content") || "",
    mediaType: formData.get("mediaType") || "VIDEO",
    videoUrl: formData.get("videoUrl") || "",
    pdfUrl: formData.get("pdfUrl") || "",
    pdfPageCount: formData.get("pdfPageCount") || undefined,
    sortOrder: formData.get("sortOrder"),
    published: checkboxValue(formData, "published"),
  });
  if (!parsed.success) {
    return firstZodError(parsed.error);
  }

  const moduleRecord = await prisma.module.findUnique({
    where: { id: parsed.data.moduleId },
    select: { id: true, courseId: true, course: { select: { slug: true } } },
  });
  if (!moduleRecord) {
    return { error: "Module could not be found." };
  }

  await prisma.lesson.create({
    data: {
      moduleId: moduleRecord.id,
      title: parsed.data.title,
      description: parsed.data.description || null,
      content: parsed.data.content || null,
      ...lessonMediaFields(parsed.data),
      sortOrder: parsed.data.sortOrder,
      published: parsed.data.published,
    },
  });
  revalidateLessonPaths(moduleRecord.courseId, moduleRecord.id, moduleRecord.course.slug);
  redirect(`/admin/courses/${moduleRecord.courseId}/modules/${moduleRecord.id}`);
}

export async function updateLesson(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdminActor();
  const parsed = updateLessonInputSchema.safeParse({
    lessonId: formData.get("lessonId"),
    moduleId: formData.get("moduleId"),
    title: formData.get("title"),
    description: formData.get("description") || "",
    content: formData.get("content") || "",
    mediaType: formData.get("mediaType") || "VIDEO",
    videoUrl: formData.get("videoUrl") || "",
    pdfUrl: formData.get("pdfUrl") || "",
    pdfPageCount: formData.get("pdfPageCount") || undefined,
    sortOrder: formData.get("sortOrder"),
    published: checkboxValue(formData, "published"),
  });
  if (!parsed.success) {
    return firstZodError(parsed.error);
  }

  const lesson = await prisma.lesson.findFirst({
    where: { id: parsed.data.lessonId, moduleId: parsed.data.moduleId },
    include: {
      module: { select: { courseId: true, course: { select: { slug: true } } } },
    },
  });
  if (!lesson) {
    return { error: "Lesson could not be found." };
  }

  await prisma.lesson.update({
    where: { id: lesson.id },
    data: {
      title: parsed.data.title,
      description: parsed.data.description || null,
      content: parsed.data.content || null,
      ...lessonMediaFields(parsed.data),
      sortOrder: parsed.data.sortOrder,
      published: parsed.data.published,
    },
  });
  revalidateLessonPaths(lesson.module.courseId, lesson.moduleId, lesson.module.course.slug);
  redirect(
    `/admin/courses/${lesson.module.courseId}/modules/${lesson.moduleId}/lessons/${lesson.id}`,
  );
}

export async function deleteLesson(formData: FormData) {
  await requireAdminActor();
  const lessonId = idSchema.safeParse(formData.get("lessonId"));
  if (!lessonId.success) {
    return;
  }

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId.data },
    include: {
      module: { select: { id: true, courseId: true, course: { select: { slug: true } } } },
    },
  });
  if (!lesson) {
    return;
  }

  await prisma.lesson.delete({ where: { id: lesson.id } });
  revalidateLessonPaths(lesson.module.courseId, lesson.module.id, lesson.module.course.slug);
  redirect(`/admin/courses/${lesson.module.courseId}/modules/${lesson.module.id}`);
}

export async function moveLesson(formData: FormData) {
  await requireAdminActor();
  const lessonId = idSchema.safeParse(formData.get("lessonId"));
  const direction = formData.get("direction") === "up" ? "up" : "down";
  if (!lessonId.success) {
    return;
  }

  const current = await prisma.lesson.findUnique({
    where: { id: lessonId.data },
    include: {
      module: { select: { courseId: true, course: { select: { slug: true } } } },
    },
  });
  if (!current) {
    return;
  }

  const neighbor = await prisma.lesson.findFirst({
    where: {
      moduleId: current.moduleId,
      sortOrder: direction === "up" ? { lt: current.sortOrder } : { gt: current.sortOrder },
    },
    orderBy: { sortOrder: direction === "up" ? "desc" : "asc" },
  });
  if (!neighbor) {
    return;
  }

  await prisma.$transaction([
    prisma.lesson.update({
      where: { id: current.id },
      data: { sortOrder: neighbor.sortOrder },
    }),
    prisma.lesson.update({
      where: { id: neighbor.id },
      data: { sortOrder: current.sortOrder },
    }),
  ]);
  revalidateLessonPaths(current.module.courseId, current.moduleId, current.module.course.slug);
}
