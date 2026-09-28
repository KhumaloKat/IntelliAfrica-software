"use client";

export default function RegisterError({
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
            <h6>Join IntelliAfrica</h6>
            <h2>Unable to load register</h2>
            <p className="page-heading-intro">
              Registration is temporarily unavailable. Please try again shortly.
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
