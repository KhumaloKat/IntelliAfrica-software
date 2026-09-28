"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdminActor, type AdminFormState } from "@/lib/admin/action-utils";
import { prisma } from "@/lib/db";

const pathSchema = z.object({
  pathId: z.string().cuid(),
  title: z.string().trim().min(3).max(120),
  summary: z.string().trim().min(10).max(2000),
  skills: z.string(),
  progression: z.string(),
  courseSlugs: z.string(),
});

function lines(value: string) {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export async function updateLearningPath(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdminActor();
  const parsed = pathSchema.safeParse({
    pathId: formData.get("pathId"),
    title: formData.get("title"),
    summary: formData.get("summary"),
    skills: formData.get("skills"),
    progression: formData.get("progression"),
    courseSlugs: formData.get("courseSlugs"),
  });
  if (!parsed.success) {
    return { error: "Check the learning path fields and try again." };
  }

  const skills = lines(parsed.data.skills);
  const progression = lines(parsed.data.progression);
  const slugs = lines(parsed.data.courseSlugs);
  const courses = await prisma.course.findMany({
    where: { slug: { in: slugs } },
    select: { id: true, slug: true },
  });
  const idBySlug = new Map(courses.map((course) => [course.slug, course.id]));
  const missing = slugs.filter((slug) => !idBySlug.has(slug));
  if (missing.length > 0) {
    return { error: `Unknown course slug: ${missing[0]}` };
  }

  await prisma.learningPath.update({
    where: { id: parsed.data.pathId },
    data: {
      title: parsed.data.title,
      summary: parsed.data.summary,
      skills,
      progression,
    },
  });
  await prisma.learningPathCourse.deleteMany({ where: { pathId: parsed.data.pathId } });
  if (slugs.length > 0) {
    await prisma.learningPathCourse.createMany({
      data: slugs.map((slug, index) => ({
        pathId: parsed.data.pathId,
        courseId: idBySlug.get(slug) as string,
        sortOrder: index + 1,
      })),
    });
  }

  revalidatePath("/learning-paths");
  revalidatePath("/admin/learning-paths");
  redirect("/admin/learning-paths");
}
