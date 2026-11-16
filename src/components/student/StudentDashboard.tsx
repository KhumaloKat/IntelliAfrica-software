import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { EnrollmentCourseCard } from "@/components/student/EnrollmentCourseCard";
import { ProfilePhotoField } from "@/components/student/ProfilePhotoField";
import type { StudentEnrollmentRecord } from "@/lib/server/enrollments";

type StudentDashboardProps = {
  name: string;
  email: string;
  image: string | null;
  stats: {
    total: number;
    active: number;
    completed: number;
  };
  enrollments: StudentEnrollmentRecord[];
  justEnrolled: boolean;
  isEmailVerified: boolean;
  awards: { id: string; certificateNumber: string; courseTitle: string; revoked: boolean }[];
};

export function StudentDashboard({
  name,
  email,
  image,
  stats,
  enrollments,
  justEnrolled,
  isEmailVerified,
  awards,
}: StudentDashboardProps) {
  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Student area</h6>
              <h2>Dashboard</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="meetings-page student-dashboard-page">
        <div className="container">
          {justEnrolled ? (
            <p className="enrol-banner" role="status">
              You&apos;re enrolled in this course.
            </p>
          ) : null}
          <div className="row">
            <div className="col-lg-12">
              <div className="account-panel student-summary-panel" id="account">
                <div className="student-summary-copy">
                  <h3>Your account</h3>
                  <p>
                    <strong>Name:</strong> {name}
                  </p>
                  <p>
                    <strong>Email:</strong> {email}
                  </p>
                  <p>
                    <span className={`verify-status-badge ${isEmailVerified ? "is-verified" : "is-pending"}`}>
                      {isEmailVerified ? "Email verified" : "Email not verified"}
                    </span>
                  </p>
                </div>
                <ProfilePhotoField image={image} name={name} />
                <div className="enrollment-stats">
                  <p>
                    <strong>Total enrolled courses:</strong> {stats.total}
                  </p>
                  <p>
                    <strong>Active courses:</strong> {stats.active}
                  </p>
                  <p>
                    <strong>Completed courses:</strong> {stats.completed}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12">
              <h3 className="student-courses-heading">Completion records</h3>
              {awards.length === 0 ? (
                <p className="student-empty-copy">
                  An IntelliAfrica completion record appears here after it is issued. It is not an external certification.
                </p>
              ) : (
                <ul>
                  {awards.map((award) => (
                    <li key={award.id}>
                      <Link href={`/student/awards/${award.id}`}>
                        {award.courseTitle} · {award.certificateNumber}
                      </Link>
                      {award.revoked ? " · revoked" : ""}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12">
              <h3 className="student-courses-heading" id="my-courses">
                My Courses
              </h3>
            </div>
            {enrollments.length === 0 ? (
              <div className="col-lg-12">
                <p className="student-empty-copy">
                  You are not enrolled in any courses yet. Browse the public
                  catalogue and choose Enrol Now.
                </p>
                <div className="main-button-red">
                  <Link href="/courses">Browse courses</Link>
                </div>
              </div>
            ) : (
              enrollments.map((enrollment) => (
                <EnrollmentCourseCard
                  key={enrollment.id}
                  enrollment={enrollment}
                />
              ))
            )}
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
