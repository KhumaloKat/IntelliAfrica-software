import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VendorPlatformPage } from "@/components/platforms/VendorPlatformPage";
import { getPlatformPage, platformPages } from "@/lib/platform-pages";
import { site } from "@/lib/data";
import { getPublishedCourses } from "@/lib/server/courses";

export const dynamic = "force-dynamic";

type PlatformRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return platformPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: PlatformRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getPlatformPage(slug);
  if (!page) {
    return { title: "Cloud platform" };
  }
  return {
    title: page.kicker,
    description: `${page.kicker} courses on ${site.name}, taught in sequence.`,
  };
}

export default async function PlatformVendorPage({ params }: PlatformRouteProps) {
  const { slug } = await params;
  const page = getPlatformPage(slug);
  if (!page) {
    notFound();
  }

  const published = await getPublishedCourses();
  const bySlug = new Map(published.map((course) => [course.slug, course]));
  const ordered = page.order
    .map((courseSlug) => bySlug.get(courseSlug))
    .filter((course) => course !== undefined);
  const listed = new Set<string>(page.order);
  const extras = published.filter(
    (course) => course.platform === page.platform && !listed.has(course.slug),
  );

  return <VendorPlatformPage page={page} courses={[...ordered, ...extras]} />;
}
