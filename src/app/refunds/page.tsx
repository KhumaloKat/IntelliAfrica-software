import type { Metadata } from "next";
import { InstitutePage } from "@/components/institute/InstitutePage";
import { contactInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Refunds",
  description:
    "IntelliAfrica publishes a refund rule with the written proposal for a confirmed cohort, not as a public checkout promise.",
  alternates: { canonical: "/refunds" },
};

export default function RefundsPage() {
  return (
    <InstitutePage
      eyebrow="Refunds"
      title="Fees and cancellations"
      lead="Public payment is offered only for a confirmed session whose fee, VAT treatment, exam inclusion and refund rule have been approved. Every other engagement is invoiced from a written proposal."
    >
      <section className="ia-section">
        <div className="container ia-prose">
          <p>
            Card checkout uses PayFast and appears on a session only after that approval. An invoice
            request on an approved session reserves a place. A card payment reserves a place only
            after PayFast confirms it. No general refund window is published outside the rule on
            that session.
          </p>
          <p>
            Questions about a proposal already sent can go to{" "}
            <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>.
          </p>
        </div>
      </section>
    </InstitutePage>
  );
}
