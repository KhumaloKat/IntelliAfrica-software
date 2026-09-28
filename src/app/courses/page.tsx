import { Footer } from "@/components/layout/Footer";
import { CourseCatalogue } from "@/components/courses/CourseCatalogue";
import { site } from "@/lib/data";
import {
  getPublishedCourseCategories,
  getPublishedCourses,
} from "@/lib/server/courses";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Courses",
  description: `${site.name} public course catalogue for professional drone training and applications.`,
};

export default async function CoursesPage() {
  const [courses, categories] = await Promise.all([
    getPublishedCourses(),
    getPublishedCourseCategories(),
  ]);

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Professional drone training</h6>
              <h2>Courses</h2>
              <p className="page-heading-intro">
                Technical training programmes in drone operations, industry
                applications, Skybrush light shows, real-estate inspection,
                engineering, and computer vision.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="meetings-page" id="course-catalogue">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="row">
                <CourseCatalogue courses={courses} categories={categories} />
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
