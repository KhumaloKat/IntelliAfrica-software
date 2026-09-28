import Link from "next/link";
import type { StudentEnrollmentRecord } from "@/lib/server/enrollments";

function formatEnrolledAt(value: Date) {
  return value.toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function statusLabel(status: StudentEnrollmentRecord["status"]) {
  if (status === "COMPLETED") {
    return "Completed";
  }
  return "Active";
}

export function EnrollmentCourseCard({
  enrollment,
}: {
  enrollment: StudentEnrollmentRecord;
}) {
  const href = `/student/courses/${enrollment.course.slug}`;
  const continueHref = `/student/courses/${enrollment.course.slug}/continue`;

  return (
    <div className="col-lg-4 col-md-6 col-sm-12">
      <article className="meeting-item enrollment-course-card">
        <div className="thumb">
          <img src={enrollment.course.image} alt="" />
          <span className="price">{enrollment.course.category}</span>
        </div>
        <div className="down-content">
          <h4>
            <Link href={href}>{enrollment.course.title}</Link>
          </h4>
          <p>{enrollment.course.shortDescription}</p>
          <p className="enrollment-meta">
            Enrolled {formatEnrolledAt(enrollment.enrolledAt)}
          </p>
          <p className="enrollment-meta">
            Status: {statusLabel(enrollment.status)}
          </p>
          <p className="enrollment-meta">
            {enrollment.progressPercent}% complete · {enrollment.completedLessons}{" "}
            of {enrollment.totalLessons} lessons
          </p>
          <div className="main-button-red">
            <Link href={enrollment.status === "COMPLETED" ? href : continueHref}>
              {enrollment.status === "COMPLETED"
                ? "View Course"
                : "Continue Course"}
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
