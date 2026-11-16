import type { Metadata } from "next";
import Link from "next/link";
import { InstitutePage } from "@/components/institute/InstitutePage";
import { aboutCopy, approachSteps, differences } from "@/lib/institute";
import "@/styles/institute-pages.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "IntelliAfrica is a professional education and management consulting organisation for AI, ICT and software delivery.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <InstitutePage
      tone="story"
      photo="/institute/about-institute.jpg"
      eyebrow="About IntelliAfrica"
      title={aboutCopy.title}
      lead={aboutCopy.lead}
    >
      <section className="ia-section">
        <div className="container ia-about-copy">
          <p>{aboutCopy.support}</p>
          <p>{aboutCopy.approach}</p>
          <h2>What the work is built around</h2>
          <ul>
            {differences.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>How engagements run</h2>
          <ol className="ia-about-steps">
            {approachSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <h2>Leadership</h2>
          <p className="ia-note">{aboutCopy.leadership}</p>
          <Link className="ia-btn" href="/contact">
            Tell us what you want to achieve
          </Link>
        </div>
      </section>
    </InstitutePage>
  );
}
