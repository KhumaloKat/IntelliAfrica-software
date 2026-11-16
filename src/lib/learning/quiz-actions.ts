"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminActor } from "@/lib/admin/action-utils";
import { requireStudent } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { passedScore, scoreAttempt } from "@/lib/learning/score";
import type { ContactFormState } from "@/lib/contact/form-state";

export async function submitQuiz(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const session = await requireStudent();
  const quizId = String(formData.get("quizId") ?? "");
  const quiz = await prisma.quiz.findUnique({
    where: { id: quizId },
    include: {
      questions: { include: { options: true } },
      lesson: { include: { module: { select: { courseId: true } } } },
    },
  });
  if (!quiz || quiz.questions.length === 0) {
    return { status: "error", message: "This assessment is not available." };
  }
  const enrollment = await prisma.enrollment.findFirst({
    where: {
      userId: session.user.id,
      courseId: quiz.lesson.module.courseId,
      status: { in: ["ACTIVE", "COMPLETED"] },
    },
    select: { id: true },
  });
  if (!enrollment) {
    return { status: "error", message: "You need an active enrolment to take this assessment." };
  }
  const selected: Record<string, string[]> = {};
  for (const question of quiz.questions) {
    selected[question.id] = formData.getAll(`q-${question.id}`).map(String);
  }
  const result = scoreAttempt(
    quiz.questions.map((question) => ({
      id: question.id,
      correctOptionIds: question.options.filter((option) => option.isCorrect).map((option) => option.id),
    })),
    selected,
  );
  const passed = passedScore(result.score, quiz.passPercent);
  const attempt = await prisma.quizAttempt.create({
    data: {
      quizId: quiz.id,
      userId: session.user.id,
      score: result.score,
      passed,
      completedAt: new Date(),
    },
  });
  const answerRows = quiz.questions.flatMap((question) => {
    const allowed = new Set(question.options.map((option) => option.id));
    return (selected[question.id] ?? [])
      .filter((optionId) => allowed.has(optionId))
      .map((optionId) => ({
        attemptId: attempt.id,
        questionId: question.id,
        optionId,
      }));
  });
  if (answerRows.length > 0) {
    await prisma.quizAnswer.createMany({ data: answerRows });
  }
  revalidatePath("/student/dashboard");
  return {
    status: "success",
    message: `Score ${result.score}%. ${passed ? "This attempt meets the pass mark." : "This attempt is below the pass mark."} The result is an IntelliAfrica assessment record, not an external credential.`,
  };
}

const optionSchema = z.object({
  text: z.string().trim().min(1).max(300),
  correct: z.boolean(),
});

export async function saveLessonQuiz(formData: FormData) {
  await requireAdminActor();
  const lessonId = String(formData.get("lessonId") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const passPercent = Number(formData.get("passPercent") ?? 70);
  if (!title || !Number.isInteger(passPercent) || passPercent < 1 || passPercent > 100) {
    return;
  }
  const existing = await prisma.quiz.findUnique({
    where: { lessonId },
    include: { _count: { select: { attempts: true } } },
  });
  if (existing && existing._count.attempts > 0) {
    return;
  }
  const questions: { prompt: string; options: { text: string; correct: boolean }[] }[] = [];
  for (let index = 1; index <= 5; index += 1) {
    const prompt = String(formData.get(`prompt${index}`) ?? "").trim();
    if (!prompt) {
      continue;
    }
    const options = ["a", "b", "c", "d"].map((key) => ({
      text: String(formData.get(`q${index}${key}`) ?? "").trim(),
      correct: formData.get(`correct${index}`) === key,
    }));
    const parsed = z.array(optionSchema).safeParse(options.filter((option) => option.text));
    if (!parsed.success || parsed.data.length < 2 || parsed.data.filter((option) => option.correct).length !== 1) {
      return;
    }
    questions.push({ prompt, options: parsed.data });
  }
  if (questions.length === 0) {
    return;
  }
  await prisma.$transaction(async (tx) => {
    if (existing) {
      await tx.quiz.delete({ where: { id: existing.id } });
    }
    await tx.quiz.create({
      data: {
        lessonId,
        title,
        passPercent,
        questions: {
          create: questions.map((question, questionIndex) => ({
            prompt: question.prompt,
            sortOrder: questionIndex,
            type: "SINGLE_CHOICE",
            options: {
              create: question.options.map((option, optionIndex) => ({
                text: option.text,
                isCorrect: option.correct,
                sortOrder: optionIndex,
              })),
            },
          })),
        },
      },
    });
  });
  revalidatePath("/admin/assessments");
  revalidatePath(`/admin/assessments/${lessonId}`);
}
