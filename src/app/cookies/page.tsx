import type { Metadata } from "next";
import { InstitutePage } from "@/components/institute/InstitutePage";

export const metadata: Metadata = {
  title: "Cookie notice",
  description:
    "IntelliAfrica sets an essential preference and a sign-in cookie. Analytics and advertising cookies are not used.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <InstitutePage
      eyebrow="Cookies"
      title="What this site stores"
      lead="Essential storage only. No analytics or advertising cookies are set, so there is no tracking choice to turn on."
    >
      <section className="ia-section">
        <div className="container ia-prose">
          <h2>Essential</h2>
          <ul>
            <li>A sign-in cookie when you log in to My Learning or admin.</li>
            <li>A preference in this browser that remembers you dismissed the cookie notice.</li>
          </ul>
          <h2>Analytics and advertising</h2>
          <p>
            None are loaded. Enquiry and registration events are not sent to an analytics service.
            A provider will be named here, and a visitor will be able to refuse it, before any
            analytics cookie is introduced.
          </p>
        </div>
      </section>
    </InstitutePage>
  );
}
