"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  checkboxValue,
  firstZodError,
  getStringList,
  requireAdminActor,
  type AdminFormState,
} from "@/lib/admin/action-utils";
import { courseInputSchema, idSchema, updateCourseInputSchema } from "@/lib/admin/schemas";
import { prisma } from "@/lib/db";

function revalidateCoursePaths(slug: string, courseId?: string) {
  revalidatePath("/");
  revalidatePath("/courses");
  revalidatePath(`/courses/${slug}`);
  revalidatePath("/admin/courses");
  revalidatePath("/admin/dashboard");
  if (courseId) {
    revalidatePath(`/admin/courses/${courseId}`);
    revalidatePath(`/admin/courses/${courseId}/edit`);
    revalidatePath(`/admin/courses/${courseId}/modules`);
  }
}

export async function createCourse(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdminActor();

  const parsed = courseInputSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    shortDescription: formData.get("shortDescription"),
    description: formData.get("description"),
    overview: formData.get("overview"),
    categoryId: formData.get("categoryId"),
    image: formData.get("image"),
    previewVideoUrl: formData.get("previewVideoUrl"),
    level: formData.get("level"),
    platform: formData.get("platform"),
    durationLabel: formData.get("durationLabel"),
    deliveryLabel: formData.get("deliveryLabel"),
    credentialOwner: formData.get("credentialOwner"),
    claimType: formData.get("claimType"),
    learningOutcomes: getStringList(formData, "learningOutcomes"),
    industryApplications: getStringList(formData, "industryApplications"),
    requirements: getStringList(formData, "requirements"),
    targetAudience: getStringList(formData, "targetAudience"),
    published: checkboxValue(formData, "published"),
  });

  if (!parsed.success) {
    return firstZodError(parsed.error);
  }

  const category = await prisma.courseCategory.findUnique({
    where: { id: parsed.data.categoryId },
    select: { id: true },
  });
  if (!category) {
    return { error: "Choose a valid category.", fieldErrors: { categoryId: "Invalid category." } };
  }

  const maxSort = await prisma.course.aggregate({ _max: { sortOrder: true } });

  let course: { id: string; slug: string };
  try {
    course = await prisma.course.create({
      data: {
        ...parsed.data,
        previewVideoUrl: parsed.data.previewVideoUrl?.trim() || null,
        level: parsed.data.level?.trim() || "",
        platform: parsed.data.platform?.trim() || "",
        durationLabel: parsed.data.durationLabel?.trim() || "",
        deliveryLabel: parsed.data.deliveryLabel?.trim() || "",
        credentialOwner: parsed.data.credentialOwner?.trim() || "",
        sortOrder: (maxSort._max.sortOrder ?? 0) + 1,
      },
      select: { id: true, slug: true },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "That slug is already in use.", fieldErrors: { slug: "Slug must be unique." } };
    }
    console.error("[createCourse]", error);
    return { error: "The course could not be created. Please try again." };
  }

  revalidateCoursePaths(course.slug, course.id);
  redirect(`/admin/courses/${course.id}/edit`);
}

export async function updateCourse(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdminActor();

  const parsed = updateCourseInputSchema.safeParse({
    courseId: formData.get("courseId"),
    title: formData.get("title"),
    slug: formData.get("slug"),
    shortDescription: formData.get("shortDescription"),
    description: formData.get("description"),
    overview: formData.get("overview"),
    categoryId: formData.get("categoryId"),
    image: formData.get("image"),
    previewVideoUrl: formData.get("previewVideoUrl"),
    level: formData.get("level"),
    platform: formData.get("platform"),
    durationLabel: formData.get("durationLabel"),
    deliveryLabel: formData.get("deliveryLabel"),
    credentialOwner: formData.get("credentialOwner"),
    claimType: formData.get("claimType"),
    learningOutcomes: getStringList(formData, "learningOutcomes"),
    industryApplications: getStringList(formData, "industryApplications"),
    requirements: getStringList(formData, "requirements"),
    targetAudience: getStringList(formData, "targetAudience"),
    published: checkboxValue(formData, "published"),
  });

  if (!parsed.success) {
    return firstZodError(parsed.error);
  }

  const existing = await prisma.course.findUnique({
    where: { id: parsed.data.courseId },
    select: { id: true, slug: true },
  });
  if (!existing) {
    return { error: "Course could not be found." };
  }

  const category = await prisma.courseCategory.findUnique({
    where: { id: parsed.data.categoryId },
    select: { id: true },
  });
  if (!category) {
    return { error: "Choose a valid category.", fieldErrors: { categoryId: "Invalid category." } };
  }

  try {
    const { courseId, previewVideoUrl, ...data } = parsed.data;
    await prisma.course.update({
      where: { id: courseId },
      data: {
        ...data,
        previewVideoUrl: previewVideoUrl?.trim() || null,
      },
    });
    revalidateCoursePaths(data.slug, courseId);
    revalidateCoursePaths(existing.slug, courseId);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "That slug is already in use.", fieldErrors: { slug: "Slug must be unique." } };
    }
    console.error("[updateCourse]", error);
    return { error: "The course could not be updated. Please try again." };
  }

  redirect(`/admin/courses/${parsed.data.courseId}/edit`);
}

export async function setCoursePublished(formData: FormData) {
  await requireAdminActor();
  const courseId = idSchema.safeParse(formData.get("courseId"));
  const published = checkboxValue(formData, "published");
  if (!courseId.success) {
    return;
  }

  const course = await prisma.course.update({
    where: { id: courseId.data },
    data: { published },
    select: { id: true, slug: true },
  });
  revalidateCoursePaths(course.slug, course.id);
}

export async function deleteCourse(formData: FormData) {
  await requireAdminActor();
  const courseId = idSchema.safeParse(formData.get("courseId"));
  if (!courseId.success) {
    return;
  }

  const course = await prisma.course.findUnique({
    where: { id: courseId.data },
    select: {
      id: true,
      slug: true,
      _count: { select: { enrollments: true } },
    },
  });

  if (!course) {
    return;
  }

  if (course._count.enrollments > 0) {
    return;
  }

  await prisma.course.delete({ where: { id: course.id } });
  revalidateCoursePaths(course.slug);
  redirect("/admin/courses");
}

export async function moveCourse(formData: FormData) {
  await requireAdminActor();
  const courseId = idSchema.safeParse(formData.get("courseId"));
  const direction = formData.get("direction") === "up" ? "up" : "down";
  if (!courseId.success) {
    return;
  }

  const current = await prisma.course.findUnique({
    where: { id: courseId.data },
    select: { id: true, slug: true, sortOrder: true },
  });
  if (!current) {
    return;
  }

  const neighbor = await prisma.course.findFirst({
    where: {
      sortOrder:
        direction === "up" ? { lt: current.sortOrder } : { gt: current.sortOrder },
    },
    orderBy: { sortOrder: direction === "up" ? "desc" : "asc" },
    select: { id: true, slug: true, sortOrder: true },
  });
  if (!neighbor) {
    return;
  }

  await prisma.$transaction([
    prisma.course.update({
      where: { id: current.id },
      data: { sortOrder: neighbor.sortOrder },
    }),
    prisma.course.update({
      where: { id: neighbor.id },
      data: { sortOrder: current.sortOrder },
    }),
  ]);
  revalidateCoursePaths(current.slug, current.id);
  revalidateCoursePaths(neighbor.slug, neighbor.id);
}
