import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { CourseLessonOutline } from "@/components/student/CourseLessonOutline";
import { CourseProgressBar } from "@/components/student/CourseProgressBar";
import { LessonMaterials } from "@/components/student/LessonMaterials";
import { requireStudent } from "@/lib/auth/guards";
import { resolveCourseSlug } from "@/lib/course-slug-aliases";
import { site } from "@/lib/data";
import { getEnrolledCourseWithLessons } from "@/lib/server/lessons";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const session = await requireStudent();
  const { slug } = await params;
  const learning = await getEnrolledCourseWithLessons(session.user.id, slug);
  return {
    title: learning?.course.title ?? "Course",
    description: `${site.name} enrolled course.`,
  };
}

export default async function StudentCoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const session = await requireStudent();
  const { slug } = await params;
  const canonicalSlug = resolveCourseSlug(slug);
  const learning = await getEnrolledCourseWithLessons(
    session.user.id,
    canonicalSlug,
  );

  if (!learning) {
    notFound();
  }

  const continueHref = learning.continueLessonId
    ? `/student/courses/${learning.course.slug}/lessons/${learning.continueLessonId}`
    : null;

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>{learning.course.category}</h6>
              <h2>{learning.course.title}</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="meetings-page lms-course-page">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 offset-lg-1">
              <article className="account-panel lms-course-panel">
                <div className="lms-course-hero">
                  <img src={learning.course.image} alt="" />
                  <div>
                    <p>{learning.course.description}</p>
                    {continueHref ? (
                      <div className="main-button-red">
                        <Link href={continueHref}>Continue Learning</Link>
                      </div>
                    ) : null}
                  </div>
                </div>
                <h3>Course progress</h3>
                <CourseProgressBar progress={learning.progress} />
                <LessonMaterials
                  materials={learning.materials}
                  heading="Course materials"
                />
                <h3>Modules</h3>
                <CourseLessonOutline
                  courseSlug={learning.course.slug}
                  modules={learning.modules}
                />
                <div className="main-button-red lms-back-link">
                  <Link href="/student/dashboard">Back to dashboard</Link>
                </div>
              </article>
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
