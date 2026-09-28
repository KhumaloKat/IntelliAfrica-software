import { Hero } from "@/components/home/Hero";
import { CloudSections } from "@/components/home/CloudSections";
import { FeaturedCourses } from "@/components/home/FeaturedCourses";
import { ContactUs } from "@/components/home/ContactUs";
import { featuredCourseSlugs } from "@/lib/data";
import { getPublishedCourses } from "@/lib/server/courses";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const courses = await getPublishedCourses();
  const featured = featuredCourseSlugs
    .map((slug) => courses.find((course) => course.slug === slug))
    .filter((course) => course !== undefined);

  return (
    <>
      <Hero />
      <CloudSections />
      <FeaturedCourses courses={featured.length > 0 ? featured : courses.slice(0, 6)} />
      <ContactUs />
    </>
  );
}
