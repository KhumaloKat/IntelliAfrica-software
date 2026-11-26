import type { Metadata } from "next";
import Link from "next/link";
import { InstituteFooter } from "@/components/institute/InstituteFooter";

export const metadata: Metadata = {
  title: "Insights",
  description: "Articles, guides, templates and briefings from IntelliAfrica. None are published yet.",
  alternates: { canonical: "/insights" },
};

const formats = [
  {
    title: "Articles",
    text: "Short notes for people leading digital work. None are published yet.",
  },
  {
    title: "Guides",
    text: "Longer practical guides. None are published yet.",
  },
  {
    title: "Templates",
    text: "Work products used in a programme or an engagement. None are published yet.",
  },
  {
    title: "Briefings",
    text: "Notes on regulation, including the EU AI Act and South African AI policy, are added only after legal review.",
  },
] as const;

export default function InsightsPage() {
  return (
    <div className="px-page">
      <section className="px-page-hero">
        <div className="px-wrap">
          <p className="px-kicker">Insights</p>
          <h1>Notes from delivery, learning and consulting.</h1>
          <p className="px-lead">
            A piece appears here when it has a publication date. Where the subject changes quickly, it also needs a
            review date. The library is empty.
          </p>
        </div>
      </section>
      <section className="px-section" aria-labelledby="insight-formats">
        <div className="px-wrap">
          <h2 id="insight-formats">What will be published</h2>
          <p className="px-note">No articles, guides, templates or briefings are published yet.</p>
          <div className="px-service-grid px-grid-2">
            {formats.map((item) => (
              <article key={item.title} className="px-service">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p>
            <Link className="px-btn" href="/contact">
              Tell us what you need <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>
      <InstituteFooter />
    </div>
  );
}
