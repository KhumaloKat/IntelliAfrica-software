import { Footer } from "@/components/layout/Footer";
import { CourseCatalogue } from "@/components/courses/CourseCatalogue";
import { site } from "@/lib/data";
import {
  getPublishedCourseCategories,
  getPublishedCourses,
} from "@/lib/server/courses";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Cloud & AI courses",
  description: `${site.name} course catalogue for cloud computing, artificial intelligence, data, DevOps, security, and FinOps.`,
};

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; platform?: string; category?: string }>;
}) {
  const params = await searchParams;
  const [courses, categories] = await Promise.all([
    getPublishedCourses(),
    getPublishedCourseCategories(),
  ]);

  return (
    <>
      <section className="cloud-page-hero">
        <div className="container">
          <p className="cloud-kicker">Course catalogue</p>
          <h1>Cloud &amp; AI courses</h1>
          <p className="cloud-lead">
            Search by platform, skill, or topic. Levels describe the teaching
            sequence. Duration and fees are added by the academy when a cohort
            is confirmed.
          </p>
        </div>
      </section>
      <section className="cloud-section" id="course-catalogue">
        <div className="container">
          <div className="row">
            <CourseCatalogue
              courses={courses}
              categories={categories}
              initialQuery={params.q ?? ""}
              initialPlatform={params.platform ?? ""}
              initialCategory={params.category ?? ""}
            />
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
