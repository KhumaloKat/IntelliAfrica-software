import { Footer } from "@/components/layout/Footer";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { site } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Forgot password",
  description: `Reset your ${site.name} password.`,
};

export default function ForgotPasswordPage() {
  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Your account</h6>
              <h2>Forgot password</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-us">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 align-self-center">
              <ForgotPasswordForm />
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
