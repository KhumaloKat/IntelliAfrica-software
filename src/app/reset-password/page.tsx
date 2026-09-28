import { Footer } from "@/components/layout/Footer";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { site } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Reset password",
  description: `Choose a new ${site.name} password.`,
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Your account</h6>
              <h2>Reset password</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-us">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 align-self-center">
              <ResetPasswordForm email={email?.trim().toLowerCase()} />
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
