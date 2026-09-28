import Image from "next/image";
import Link from "next/link";
import type { Course } from "@/lib/data";
import {
  EnrolCTA,
  type EnrollmentCtaMode,
} from "@/components/courses/EnrolCTA";

type CourseHeroProps = {
  course: Course;
  courseId: string;
  enrollmentMode: EnrollmentCtaMode;
};

export function CourseHero({
  course,
  courseId,
  enrollmentMode,
}: CourseHeroProps) {
  return (
    <section className="heading-page header-text course-hero" id="top">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <p className="course-hero-category">
              {course.platform ? `${course.platform} · ` : ""}
              {course.category}
              {course.level ? ` · ${course.level}` : ""}
            </p>
            <h1>{course.title}</h1>
            <p className="course-hero-copy">{course.shortDescription}</p>
            {course.durationLabel ? <p className="course-hero-copy">Duration: {course.durationLabel}</p> : null}
            <div className="course-hero-actions">
              <EnrolCTA
                courseId={courseId}
                slug={course.slug}
                mode={enrollmentMode}
              />
              <div className="main-button-yellow">
                <Link href="/courses">Back to Courses</Link>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <Image
              className="course-hero-image"
              src={course.image}
              alt={`${course.title} — ${course.category}`}
              width={960}
              height={540}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
