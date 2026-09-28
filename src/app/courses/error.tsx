"use client";

export default function CoursesError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="heading-page header-text">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <h6>IntelliAfrica</h6>
            <h2>Unable to load courses</h2>
            <p className="page-heading-intro">
              Course information is temporarily unavailable. Please try again
              shortly.
            </p>
            <button type="button" className="btn btn-primary" onClick={reset}>
              Try again
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
