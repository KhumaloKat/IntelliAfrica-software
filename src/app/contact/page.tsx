import type { Metadata } from "next";
import { contactInfo } from "@/lib/data";
import { LeadForm } from "@/components/institute/LeadForm";
import { isLeadKind } from "@/lib/leads/kinds";
import { InstitutePage } from "@/components/institute/InstitutePage";

export const metadata: Metadata = {
  title: "Contact",
  description: "Enquire about training, consulting, partnerships and corporate programmes.",
  alternates: { canonical: "/contact" },
};

type ContactPageProps = {
  searchParams: Promise<{ type?: string; from?: string; service?: string; topic?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const query = await searchParams;
  const initialKind = isLeadKind(query.type) ? query.type : "GENERAL";
  const source =
    query.from && query.from.startsWith("/") && !query.from.startsWith("//")
      ? query.from.slice(0, 80)
      : "/contact";

  return (
    <InstitutePage
      eyebrow="Contact"
      title="Tell us what you want to achieve"
      lead="Every enquiry is sent from this page: training, corporate programmes, executive education, consulting and partnerships."
      tone="stage"
      photo="/institute/contact-office.jpg"
    >
      <section className="ia-section ia-contact-wrap">
        <div className="container ge-split ia-contact-panel">
          <LeadForm
            key={initialKind}
            initialKind={initialKind}
            source={source}
            service={query.service?.slice(0, 120) ?? ""}
            topic={query.topic?.slice(0, 120) ?? ""}
          />
          <aside className="ge-office">
            <h3>Head office</h3>
            <p>{contactInfo.address}</p>
            <p>{contactInfo.phone}</p>
            <p>
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </p>
            <p>Monday–Friday, 08:00–17:00</p>
          </aside>
        </div>
      </section>
    </InstitutePage>
  );
}
