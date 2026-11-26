import type { Metadata } from "next";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { ContactEnquiryForm } from "@/components/partner/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send an enquiry to IntelliAfrica. Phone, email, office address and social profiles are published only after they are confirmed.",
  alternates: { canonical: "/contact" },
};

type ContactPageProps = {
  searchParams: Promise<{ type?: string; from?: string; service?: string; topic?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const query = await searchParams;
  const source =
    query.from && query.from.startsWith("/") && !query.from.startsWith("//") ? query.from.slice(0, 80) : "/contact";

  return (
    <div className="px-page">
      <section className="px-page-hero">
        <div className="px-wrap">
          <p className="px-kicker">Contact</p>
          <h1>Talk to IntelliAfrica.</h1>
          <p className="px-lead">
            Use the form. A phone number, email address, office and social profiles are shown here only after they are
            confirmed. Until then, this form is the way to reach the team.
          </p>
        </div>
      </section>
      <section className="px-enquire">
        <div className="px-wrap px-split">
          <div>
            <h2>What we can reply about</h2>
            <ul className="px-stack">
              <li>Academy programmes and cohorts for organisations</li>
              <li>Software development</li>
              <li>Consulting and partnerships</li>
            </ul>
            <p className="px-note">
              Do not include confidential information. The reply uses the email or phone you provide. No public office
              address is published yet.
            </p>
          </div>
          <ContactEnquiryForm
            initialKind={query.type}
            source={source}
            service={query.service?.slice(0, 120) ?? ""}
            topic={query.topic?.slice(0, 120) ?? ""}
          />
        </div>
      </section>
      <InstituteFooter />
    </div>
  );
}
