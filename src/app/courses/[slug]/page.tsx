import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { CourseDetail } from "@/components/courses/CourseDetail";
import type { EnrollmentCtaMode } from "@/components/courses/EnrolCTA";
import { getPublishedCoursePageData } from "@/lib/server/courses";
import { getPathsForCourseSlug } from "@/lib/server/learning-paths";
import { isStudentEnrolled } from "@/lib/server/enrollments";

type CourseDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: CourseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pageData = await getPublishedCoursePageData(slug);

  if (!pageData) {
    notFound();
  }

  return {
    title: pageData.course.title,
    description: pageData.course.shortDescription,
  };
}

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const { slug } = await params;
  const pageData = await getPublishedCoursePageData(slug);

  if (!pageData) {
    notFound();
  }

  const session = await auth();
  const relatedPaths = await getPathsForCourseSlug(pageData.course.slug);
  let enrollmentMode: EnrollmentCtaMode = "guest";

  if (session?.user?.role === "ADMIN") {
    enrollmentMode = "admin";
  } else if (session?.user?.id && session.user.role === "STUDENT") {
    const enrolled = await isStudentEnrolled(session.user.id, pageData.id);
    enrollmentMode = enrolled ? "enrolled" : "student";
  }

  return (
    <CourseDetail
      course={pageData.course}
      courseId={pageData.id}
      enrollmentMode={enrollmentMode}
      learningPaths={relatedPaths}
    />
  );
}
