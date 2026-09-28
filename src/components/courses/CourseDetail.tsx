import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import type { Course } from "@/lib/data";
import { CourseHero } from "@/components/courses/CourseHero";
import { CourseOverview } from "@/components/courses/CourseOverview";
import { LearningOutcomes } from "@/components/courses/LearningOutcomes";
import { CourseCurriculum } from "@/components/courses/CourseCurriculum";
import { CourseApplications } from "@/components/courses/CourseApplications";
import { CourseRequirements } from "@/components/courses/CourseRequirements";
import { TargetAudience } from "@/components/courses/TargetAudience";
import {
  EnrolCTA,
  type EnrollmentCtaMode,
} from "@/components/courses/EnrolCTA";

type CourseDetailProps = {
  course: Course;
  courseId: string;
  enrollmentMode: EnrollmentCtaMode;
  learningPaths?: { slug: string; title: string }[];
};

export function CourseDetail({
  course,
  courseId,
  enrollmentMode,
  learningPaths = [],
}: CourseDetailProps) {
  const heading =
    enrollmentMode === "enrolled" ? "Continue learning" : "Request Training";

  const copy =
    enrollmentMode === "admin"
      ? "Administrators do not submit training requests as students."
      : enrollmentMode === "enrolled"
        ? "You are enrolled in this course. Continue from your student course page."
        : "Submit a training request. Our team will review it and contact you with availability and a quotation.";

  return (
    <>
      <CourseHero
        course={course}
        courseId={courseId}
        enrollmentMode={enrollmentMode}
      />
      <section className="meetings-page course-detail-page" id="course-detail">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="meeting-single-item course-detail-panel">
                <div className="down-content">
                  <CourseOverview course={course} />
                  <LearningOutcomes course={course} />
                  <CourseCurriculum course={course} />
                  <CourseApplications course={course} />
                  <CourseRequirements course={course} />
                  <TargetAudience course={course} />
                  {learningPaths.length > 0 ? (
                    <section className="course-section" aria-labelledby="paths-heading">
                      <h2 id="paths-heading">Learning paths</h2>
                      <p>This course appears in the following study routes.</p>
                      <ul className="course-list">
                        {learningPaths.map((path) => (
                          <li key={path.slug}>
                            <Link href={`/learning-paths#${path.slug}`}>{path.title}</Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ) : null}
                  <section
                    className="course-section enrol-section"
                    id="enrol"
                    aria-labelledby="enrol-heading"
                  >
                    <h2 id="enrol-heading">{heading}</h2>
                    <p>{copy}</p>
                    <div className="enrol-section-actions">
                      <EnrolCTA
                        courseId={courseId}
                        slug={course.slug}
                        mode={enrollmentMode}
                      />
                      <div className="main-button-yellow">
                        <Link href="/courses">Back to Courses</Link>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
