import type { Metadata } from "next";
import Link from "next/link";
import { InstitutePage } from "@/components/institute/InstitutePage";
import "@/styles/institute-pages.css";

const formats = [
  ["Articles", "Short notes for digital leaders. None are published yet."],
  ["Guides", "Longer practical guides. None are published yet."],
  ["Templates", "Work products used in class. None are published yet."],
  ["Briefings", "Regulatory notes, including the EU AI Act and South African AI policy, are added only after legal review."],
] as const;

export const metadata: Metadata = {
  title: "Resources",
  description: "Ideas, frameworks and practical tools for digital leaders.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <InstitutePage
      eyebrow="Resources"
      title="Ideas, frameworks and practical tools for digital leaders"
      lead="A resource is listed here only when it has a publication date and, where the topic changes quickly, a review date."
    >
      <section className="ia-section">
        <div className="container ia-library">
          <p className="ia-note">The library is empty. No articles are published yet.</p>
          <dl>
            {formats.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <Link className="ia-btn dark" href="/contact">
            Tell us what you need
          </Link>
        </div>
      </section>
    </InstitutePage>
  );
}
