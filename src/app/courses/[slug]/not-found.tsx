import Link from "next/link";

export default function CourseNotFound() {
  return (
    <section className="heading-page header-text">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <h6>IntelliAfrica</h6>
            <h2>Course not found</h2>
            <p className="page-heading-intro">
              This course is not available. It may be unpublished or the address
              may be incorrect.
            </p>
            <Link href="/courses">Back to courses</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
