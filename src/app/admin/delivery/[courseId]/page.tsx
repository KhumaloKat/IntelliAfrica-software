import Link from "next/link";
import { notFound } from "next/navigation";
import { CohortCoursePanel } from "@/components/learning/CohortCoursePanel";
import { getCourseDelivery } from "@/lib/server/delivery";

export const dynamic = "force-dynamic";

export default async function AdminDeliveryCoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = await getCourseDelivery(courseId);
  if (!course) notFound();

  return (
    <>
      <p>
        <Link href="/admin/delivery">Back to learner delivery</Link>
      </p>
      <CohortCoursePanel
        course={course}
        recordHref={(id) => `/admin/delivery/enrollments/${id}`}
        sessionHref={(id) => `/admin/delivery/sessions/${id}`}
      />
    </>
  );
}
