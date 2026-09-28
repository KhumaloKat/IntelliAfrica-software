"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  firstZodError,
  requireAdminActor,
  type AdminFormState,
} from "@/lib/admin/action-utils";
import {
  idSchema,
  moduleInputSchema,
  updateModuleInputSchema,
} from "@/lib/admin/schemas";
import { prisma } from "@/lib/db";

function revalidateModulePaths(courseId: string, slug?: string) {
  revalidatePath(`/admin/courses/${courseId}/modules`);
  revalidatePath(`/admin/courses/${courseId}`);
  if (slug) {
    revalidatePath(`/courses/${slug}`);
    revalidatePath(`/student/courses/${slug}`);
  }
}

export async function createModule(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdminActor();
  const parsed = moduleInputSchema.safeParse({
    courseId: formData.get("courseId"),
    title: formData.get("title"),
    description: formData.get("description") || "",
    sortOrder: formData.get("sortOrder"),
  });
  if (!parsed.success) {
    return firstZodError(parsed.error);
  }

  const course = await prisma.course.findUnique({
    where: { id: parsed.data.courseId },
    select: { id: true, slug: true },
  });
  if (!course) {
    return { error: "Course could not be found." };
  }

  await prisma.module.create({
    data: {
      courseId: course.id,
      title: parsed.data.title,
      description: parsed.data.description || null,
      sortOrder: parsed.data.sortOrder,
    },
  });
  revalidateModulePaths(course.id, course.slug);
  redirect(`/admin/courses/${course.id}/modules`);
}

export async function updateModule(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdminActor();
  const parsed = updateModuleInputSchema.safeParse({
    courseId: formData.get("courseId"),
    moduleId: formData.get("moduleId"),
    title: formData.get("title"),
    description: formData.get("description") || "",
    sortOrder: formData.get("sortOrder"),
  });
  if (!parsed.success) {
    return firstZodError(parsed.error);
  }

  const moduleRecord = await prisma.module.findFirst({
    where: { id: parsed.data.moduleId, courseId: parsed.data.courseId },
    include: { course: { select: { slug: true } } },
  });
  if (!moduleRecord) {
    return { error: "Module could not be found." };
  }

  await prisma.module.update({
    where: { id: moduleRecord.id },
    data: {
      title: parsed.data.title,
      description: parsed.data.description || null,
      sortOrder: parsed.data.sortOrder,
    },
  });
  revalidateModulePaths(parsed.data.courseId, moduleRecord.course.slug);
  redirect(`/admin/courses/${parsed.data.courseId}/modules/${moduleRecord.id}`);
}

export async function deleteModule(formData: FormData) {
  await requireAdminActor();
  const moduleId = idSchema.safeParse(formData.get("moduleId"));
  if (!moduleId.success) {
    return;
  }

  const moduleRecord = await prisma.module.findUnique({
    where: { id: moduleId.data },
    select: { id: true, courseId: true, course: { select: { slug: true } } },
  });
  if (!moduleRecord) {
    return;
  }

  await prisma.module.delete({ where: { id: moduleRecord.id } });
  revalidateModulePaths(moduleRecord.courseId, moduleRecord.course.slug);
  redirect(`/admin/courses/${moduleRecord.courseId}/modules`);
}

export async function moveModule(formData: FormData) {
  await requireAdminActor();
  const moduleId = idSchema.safeParse(formData.get("moduleId"));
  const direction = formData.get("direction") === "up" ? "up" : "down";
  if (!moduleId.success) {
    return;
  }

  const current = await prisma.module.findUnique({
    where: { id: moduleId.data },
    select: {
      id: true,
      courseId: true,
      sortOrder: true,
      course: { select: { slug: true } },
    },
  });
  if (!current) {
    return;
  }

  const neighbor = await prisma.module.findFirst({
    where: {
      courseId: current.courseId,
      sortOrder: direction === "up" ? { lt: current.sortOrder } : { gt: current.sortOrder },
    },
    orderBy: { sortOrder: direction === "up" ? "desc" : "asc" },
  });
  if (!neighbor) {
    return;
  }

  await prisma.$transaction([
    prisma.module.update({
      where: { id: current.id },
      data: { sortOrder: neighbor.sortOrder },
    }),
    prisma.module.update({
      where: { id: neighbor.id },
      data: { sortOrder: current.sortOrder },
    }),
  ]);
  revalidateModulePaths(current.courseId, current.course.slug);
}
