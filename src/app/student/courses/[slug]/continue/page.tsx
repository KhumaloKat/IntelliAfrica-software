import { notFound, redirect } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { resolveCourseSlug } from "@/lib/course-slug-aliases";
import { getEnrolledCourseWithLessons } from "@/lib/server/lessons";

export const dynamic = "force-dynamic";

export default async function ContinueCoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const session = await requireStudent();
  const { slug } = await params;
  const learning = await getEnrolledCourseWithLessons(
    session.user.id,
    resolveCourseSlug(slug),
  );

  if (!learning) {
    notFound();
  }

  if (!learning.continueLessonId) {
    redirect(`/student/courses/${learning.course.slug}`);
  }

  redirect(
    `/student/courses/${learning.course.slug}/lessons/${learning.continueLessonId}`,
  );
}
