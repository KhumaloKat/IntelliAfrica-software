import { redirect } from "next/navigation";
import { getPublishedCourseBySlug } from "@/lib/server/courses";

type MeetingsSlugRedirectProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export default async function MeetingsSlugRedirectPage({
  params,
}: MeetingsSlugRedirectProps) {
  const { slug } = await params;
  const course = await getPublishedCourseBySlug(slug);
  redirect(course ? `/courses/${course.slug}` : "/courses");
}
