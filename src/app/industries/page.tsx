import type { Metadata } from "next";
import Link from "next/link";
import { InstitutePage } from "@/components/institute/InstitutePage";
import "@/styles/institute-pages.css";

const sectors = [
  ["Public sector", "Training and advisory for departments that need clearer project control, ICT governance and responsible use of AI."],
  ["Universities", "Executive and professional programmes for academic leaders and for students moving into technology management roles."],
  ["Financial services", "Governance, risk and delivery support for institutions modernising technology and reporting."],
  ["Healthcare", "Programme and data-governance support where technology change has to stay accountable."],
  ["Utilities", "Project, asset and technology leadership for organisations that run essential services."],
  ["Professional services", "Practice development in project management, business analysis and AI governance."],
  ["Retail and SMEs", "Practical training and shorter advisory engagements for owners and small leadership teams."],
] as const;

export const metadata: Metadata = {
  title: "Industries",
  description: "Training and consulting for public sector, education, financial services, SMEs and other sectors.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <InstitutePage
      eyebrow="Industries"
      title="Solutions for the way your sector works"
      lead="Client names are listed only when a reference has been approved. These notes describe the kind of work, not a client list."
    >
      <section>
        {sectors.map(([title, text], index) => (
          <article key={title} className={index % 2 === 0 ? "ia-sector-band" : "ia-sector-band alt"}>
            <div className="container">
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          </article>
        ))}
        <div className="container ia-section">
          <Link className="ia-btn" href="/contact">
            Discuss industry needs
          </Link>
        </div>
      </section>
    </InstitutePage>
  );
}
