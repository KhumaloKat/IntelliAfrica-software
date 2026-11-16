import type { Metadata } from "next";
import Link from "next/link";
import { InstitutePage } from "@/components/institute/InstitutePage";
import { approachSteps, consultingServices } from "@/lib/institute";
import "@/styles/institute-consulting.css";

export const metadata: Metadata = {
  title: "AI & ICT Management Consulting",
  description:
    "AI strategy, digital governance, PMO, software project delivery and ERP transformation advisory.",
  alternates: { canonical: "/consulting" },
};

const stepNotes = [
  "Agree the business outcome and who will own it.",
  "Review delivery, governance and readiness before a scope is set.",
  "Name the roadmap, controls and the advisory outputs.",
  "Prepare the people who will use the new controls.",
  "Support the change under an approved statement of work.",
  "Agree the evidence that shows whether the work is progressing.",
];

export default function ConsultingPage() {
  return (
    <InstitutePage
      tone="stage"
      photo="/institute/consulting-workshop.jpg"
      eyebrow="Consulting"
      title="Move from strategy to measurable transformation"
      lead="Specialist AI, programme, governance, process and ERP advisory. Training and consulting are separate unless a proposal joins them."
      action={
        <Link className="ia-btn" href="/contact?type=CONSULTING&from=/consulting">
          Talk to us
        </Link>
      }
    >
      <section className="ia-consult-board">
        <div className="container">
          <h2>Consulting services</h2>
          <p className="ia-consult-lead">
            Engagements are scoped as a discovery workshop, diagnostic, implementation advisory, or
            monthly oversight. Fees follow an approved statement of work.
          </p>
          <ul>
            {consultingServices.map((service) => (
              <li key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.intro}</p>
                <p>
                  <strong>Deliverables. </strong>
                  {service.deliverables}
                </p>
                <Link href={`/contact?type=CONSULTING&from=/consulting&service=${encodeURIComponent(service.title)}`}>
                  Discuss this <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="ia-consult-method">
        <div className="container">
          <h2>How a consulting engagement runs</h2>
          <ol>
            {approachSteps.map((step, index) => (
              <li key={step}>
                <h3>{step}</h3>
                <p>{stepNotes[index]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </InstitutePage>
  );
}
