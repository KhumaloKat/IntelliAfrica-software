import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { Footer } from "@/components/layout/Footer";
import { getSafeCallbackUrl, resolvePostLoginPath } from "@/lib/auth/callback-url";
import { site } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Register",
  description: `Create a ${site.name} student account.`,
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const session = await auth();
  const { callbackUrl } = await searchParams;
  const safeCallback = getSafeCallbackUrl(callbackUrl, "");

  if (session?.user?.role) {
    redirect(resolvePostLoginPath(session.user.role, callbackUrl));
  }

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Join IntelliAfrica</h6>
              <h2>Register</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-us">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 align-self-center">
              <RegisterForm callbackUrl={safeCallback || undefined} />
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
