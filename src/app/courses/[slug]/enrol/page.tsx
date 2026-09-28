import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { Footer } from "@/components/layout/Footer";
import { EnrollmentRequestForm } from "@/components/courses/EnrollmentRequestForm";
import { getPublishedCoursePageData } from "@/lib/server/courses";
import { isStudentEnrolled } from "@/lib/server/enrollments";
import { site } from "@/lib/data";
import Link from "next/link";

type EnrolPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ submitted?: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: EnrolPageProps) {
  const { slug } = await params;
  const pageData = await getPublishedCoursePageData(slug);
  return {
    title: pageData ? `Request training — ${pageData.course.title}` : "Request training",
    description: `Submit a training request for ${site.name}.`,
  };
}

export default async function CourseEnrolPage({ params, searchParams }: EnrolPageProps) {
  const { slug } = await params;
  const { submitted } = await searchParams;
  const pageData = await getPublishedCoursePageData(slug);
  if (!pageData) {
    notFound();
  }

  const session = await auth();
  if (session?.user?.role === "ADMIN") {
    notFound();
  }

  if (session?.user?.id && session.user.role === "STUDENT") {
    const enrolled = await isStudentEnrolled(session.user.id, pageData.id);
    if (enrolled) {
      return (
        <>
          <section className="heading-page header-text" id="top">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <h6>{pageData.course.title}</h6>
                  <h2>Already enrolled</h2>
                </div>
              </div>
            </div>
          </section>
          <section className="contact-us">
            <div className="container">
              <p>You already have LMS access for this course.</p>
              <div className="main-button-red">
                <Link href={`/student/courses/${slug}/continue`}>Continue Course</Link>
              </div>
            </div>
            <Footer />
          </section>
        </>
      );
    }
  }

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Training request</h6>
              <h2>{pageData.course.title}</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-us">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 offset-lg-1">
              <div className="section-heading">
                <h2>Request this training</h2>
                <p className="training-request-intro">
                  Submitting this form does not enrol you in the LMS. Our team will review
                  your request and contact you with availability and a quotation.
                </p>
              </div>
              <EnrollmentRequestForm
                courseId={pageData.id}
                courseTitle={pageData.course.title}
                defaultName={session?.user?.name ?? undefined}
                defaultEmail={session?.user?.email ?? undefined}
                submitted={submitted === "1"}
              />
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
