"use client";

import Link from "next/link";

export type EnrollmentCtaMode = "guest" | "student" | "enrolled" | "admin";

type EnrolCTAProps = {
  courseId: string;
  slug: string;
  mode: EnrollmentCtaMode;
};

export function EnrolCTA({ slug, mode }: EnrolCTAProps) {
  const requestHref = `/courses/${slug}/enrol`;
  const continueHref = `/student/courses/${slug}/continue`;

  if (mode === "admin") {
    return null;
  }

  if (mode === "enrolled") {
    return (
      <div className="enrol-cta">
        <div className="main-button-red">
          <Link href={continueHref}>Continue Course</Link>
        </div>
        <p className="enrol-note enrol-note-success" role="status">
          You are already enrolled in this course.
        </p>
      </div>
    );
  }

  return (
    <div className="enrol-cta">
      <div className="main-button-red">
        <Link href={requestHref}>Request Training</Link>
      </div>
    </div>
  );
}
