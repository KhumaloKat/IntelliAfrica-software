import type { Metadata } from "next";
import { InstitutePage } from "@/components/institute/InstitutePage";
import { contactInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms of use",
  description:
    "How the IntelliAfrica website may be used, and when a training or consulting engagement begins.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <InstitutePage
      eyebrow="Terms"
      title="Using this website"
      lead="These terms describe the public website. A training, consulting, or partnership engagement starts only when both sides accept a written proposal."
    >
      <section className="ia-section">
        <div className="container ia-prose">
          <h2>Catalogue and claims</h2>
          <p>
            Course pages describe IntelliAfrica programmes. A page states whether the award is an
            IntelliAfrica completion record, independent preparation for someone else’s exam, or
            authorised training. Titles and owner names are references. They are not a partnership,
            a licence, or an accreditation unless that page says the status has been confirmed.
          </p>
          <p>
            Dates, fees, taxes, and exam vouchers are not part of these terms. They appear only in
            a confirmed schedule listing or in a written proposal.
          </p>
          <h2>Accounts</h2>
          <p>
            Keep your sign-in details to yourself. My Learning shows the courses and progress
            attached to that account. Materials made available to enrolled learners are for those
            learners, not for public redistribution.
          </p>
          <h2>Questions</h2>
          <p>
            Write to <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a> about these
            terms. Registration details for the operating entity are published when they have been
            confirmed.
          </p>
        </div>
      </section>
    </InstitutePage>
  );
}
