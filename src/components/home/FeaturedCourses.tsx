import Link from "next/link";
import type { Course } from "@/lib/data";

export function FeaturedCourses({ courses }: { courses: Course[] }) {
  return (
    <section className="cloud-section cloud-section-soft" id="courses">
      <div className="container">
        <div className="home-split">
          <div>
            <p className="cloud-kicker">Featured courses</p>
            <h2>Start with a foundations course.</h2>
            <p className="cloud-lead">
              The full catalogue, with search and filters, is on the courses page.
            </p>
            <Link className="cloud-btn cloud-btn-ghost-dark" href="/courses">
              Browse all courses
            </Link>
          </div>
          <ol className="home-courses">
            {courses.map((course, index) => (
              <li key={course.slug}>
                <Link href={`/courses/${course.slug}`}>
                  <em>{String(index + 1).padStart(2, "0")}</em>
                  <span>
                    <strong>{course.title}</strong>
                    <small>
                      {course.platform}
                      {course.level ? ` · ${course.level}` : ""}
                    </small>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
