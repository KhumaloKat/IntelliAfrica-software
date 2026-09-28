"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { markLessonCompleteSchema } from "@/lib/lessons/schemas";

export type MarkLessonCompleteState = {
  status: "idle" | "completed" | "already-complete" | "error";
  message: string;
};

const UNAVAILABLE_MESSAGE = "This lesson is not available.";
const GENERIC_FAILURE = "Lesson progress could not be saved. Please try again.";

export async function markLessonComplete(
  _prev: MarkLessonCompleteState,
  formData: FormData,
): Promise<MarkLessonCompleteState> {
  const parsed = markLessonCompleteSchema.safeParse({
    lessonId: formData.get("lessonId"),
  });

  if (!parsed.success) {
    return { status: "error", message: UNAVAILABLE_MESSAGE };
  }

  const session = await auth();
  const sessionUserId = session?.user?.id;
  if (!sessionUserId) {
    redirect("/login?callbackUrl=/student/dashboard");
  }

  if (session.user.role !== "STUDENT") {
    return { status: "error", message: UNAVAILABLE_MESSAGE };
  }

  const user = await prisma.user.findUnique({
    where: { id: sessionUserId },
    select: { id: true, role: true },
  });

  if (!user || user.role !== "STUDENT") {
    return { status: "error", message: UNAVAILABLE_MESSAGE };
  }

  try {
    const result = await prisma.$transaction(async (tx) => {
      const lesson = await tx.lesson.findFirst({
        where: {
          id: parsed.data.lessonId,
          published: true,
          module: {
            course: { published: true },
          },
        },
        select: {
          id: true,
          module: {
            select: {
              courseId: true,
              course: { select: { slug: true } },
            },
          },
        },
      });

      if (!lesson) {
        return { kind: "unavailable" as const };
      }

      const enrollment = await tx.enrollment.findUnique({
        where: {
          userId_courseId: {
            userId: user.id,
            courseId: lesson.module.courseId,
          },
        },
        select: {
          id: true,
          status: true,
          completedAt: true,
        },
      });

      if (
        !enrollment ||
        (enrollment.status !== "ACTIVE" && enrollment.status !== "COMPLETED")
      ) {
        return { kind: "unavailable" as const };
      }

      const now = new Date();
      const existing = await tx.lessonProgress.findUnique({
        where: {
          userId_lessonId: {
            userId: user.id,
            lessonId: lesson.id,
          },
        },
        select: {
          id: true,
          completed: true,
        },
      });

      if (existing?.completed) {
        await tx.lessonProgress.update({
          where: { id: existing.id },
          data: { lastAccessedAt: now },
        });
        return {
          kind: "already-complete" as const,
          slug: lesson.module.course.slug,
        };
      }

      await tx.lessonProgress.upsert({
        where: {
          userId_lessonId: {
            userId: user.id,
            lessonId: lesson.id,
          },
        },
        create: {
          userId: user.id,
          lessonId: lesson.id,
          completed: true,
          completedAt: now,
          lastAccessedAt: now,
        },
        update: {
          completed: true,
          completedAt: now,
          lastAccessedAt: now,
        },
      });

      const [totalPublished, completedPublished] = await Promise.all([
        tx.lesson.count({
          where: {
            published: true,
            module: { courseId: lesson.module.courseId },
          },
        }),
        tx.lessonProgress.count({
          where: {
            userId: user.id,
            completed: true,
            lesson: {
              published: true,
              module: { courseId: lesson.module.courseId },
            },
          },
        }),
      ]);

      if (totalPublished > 0 && completedPublished >= totalPublished) {
        await tx.enrollment.update({
          where: { id: enrollment.id },
          data: {
            status: "COMPLETED",
            completedAt: enrollment.completedAt ?? now,
          },
        });
      }

      return {
        kind: "completed" as const,
        slug: lesson.module.course.slug,
        lessonId: lesson.id,
      };
    });

    if (result.kind === "unavailable") {
      return { status: "error", message: UNAVAILABLE_MESSAGE };
    }

    revalidatePath("/student/dashboard");
    revalidatePath(`/student/courses/${result.slug}`);
    revalidatePath(
      `/student/courses/${result.slug}/lessons/${parsed.data.lessonId}`,
    );

    if (result.kind === "already-complete") {
      return { status: "already-complete", message: "Lesson already completed." };
    }

    return { status: "completed", message: "Lesson marked complete." };
  } catch (error) {
    console.error("[markLessonComplete]", error);
    return { status: "error", message: GENERIC_FAILURE };
  }
}
