import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { aboutContent } from "@/lib/data";

export function AboutSection() {
  return (
    <>
      <section className="cloud-page-hero">
        <div className="container">
          <p className="cloud-kicker">{aboutContent.eyebrow}</p>
          <h1>{aboutContent.title}</h1>
          <p className="cloud-lead">{aboutContent.intro}</p>
        </div>
      </section>
      <section className="cloud-section">
        <div className="container cloud-grid cloud-grid-2">
          {aboutContent.sections.map((section) => (
            <article className="cloud-card" key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </article>
          ))}
        </div>
        <div className="container cloud-actions">
          <Link className="cloud-btn" href="/courses">
            Explore courses
          </Link>
          <Link className="cloud-btn cloud-btn-ghost cloud-btn-ghost-dark" href="/contact">
            Contact the academy
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
