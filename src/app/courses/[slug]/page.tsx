import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InstituteCourse } from "@/components/institute/InstituteCourse";
import { getProgramme } from "@/lib/institute-catalogue";

type CourseDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: CourseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const programme = getProgramme(slug);
  if (!programme) {
    return { title: "Course" };
  }
  return {
    title: programme.title,
    description: programme.summary,
    alternates: { canonical: `/courses/${programme.slug}` },
  };
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { slug } = await params;
  const programme = getProgramme(slug);
  if (!programme) {
    notFound();
  }
  return <InstituteCourse programme={programme} />;
}
