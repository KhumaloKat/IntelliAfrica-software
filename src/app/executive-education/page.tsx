import type { Metadata } from "next";
import Link from "next/link";
import { InstitutePage } from "@/components/institute/InstitutePage";
import "@/styles/institute-pages.css";

const topics = [
  ["Board-level AI governance", "Oversight responsibilities, policies and the questions a board should ask."],
  ["Executive AI strategy", "Use cases, investment choices and how value will be measured."],
  ["CIO and CTO leadership", "Technology leadership for people accountable for delivery and risk."],
  ["Digital investment and risk", "How to compare technology options without treating a tool as the strategy."],
  ["Project sponsorship", "What sponsors own across benefits, decisions and escalation."],
  ["Custom executive retreats", "A private programme built around one leadership decision."],
] as const;

export const metadata: Metadata = {
  title: "Executive Education",
  description: "Practical learning for boards, directors, CIOs, CTOs and project sponsors.",
  alternates: { canonical: "/executive-education" },
};

export default function ExecutiveEducationPage() {
  return (
    <InstitutePage
      tone="center"
      eyebrow="Executive education"
      title="Lead digital change with clarity and accountability"
      lead="Practical learning for boards, directors, CIOs, CTOs and project sponsors. Outcomes and facilitator credentials are published with each programme once they are approved."
    >
      <section className="ia-section">
        <div className="container">
          <ol className="ia-exec-topics">
            {topics.map(([title, text]) => (
              <li key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <Link className="ia-btn" href="/contact?type=EXECUTIVE&from=/executive-education">
            Request an executive programme
          </Link>
        </div>
      </section>
    </InstitutePage>
  );
}
