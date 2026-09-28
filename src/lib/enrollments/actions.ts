"use server";

import { redirect } from "next/navigation";
import { enrollInCourseSchema } from "@/lib/enrollments/schemas";
import { prisma } from "@/lib/db";

export type EnrollInCourseState = {
  status: "idle" | "error" | "already-enrolled";
  message: string;
};

const UNAVAILABLE_MESSAGE = "This course is not available for enrolment.";

export async function enrollInCourse(
  _prev: EnrollInCourseState,
  formData: FormData,
): Promise<EnrollInCourseState> {
  const parsed = enrollInCourseSchema.safeParse({
    courseId: formData.get("courseId"),
  });

  if (!parsed.success) {
    return { status: "error", message: UNAVAILABLE_MESSAGE };
  }

  const course = await prisma.course.findUnique({
    where: { id: parsed.data.courseId },
    select: { slug: true },
  });

  if (!course) {
    return { status: "error", message: UNAVAILABLE_MESSAGE };
  }

  redirect(`/courses/${course.slug}/enrol`);
}
