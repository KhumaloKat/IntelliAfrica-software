import Link from "next/link";

export function Hero() {
  return (
    <section className="cloud-hero" id="top">
      <div className="cloud-hero-copy">
        <p className="cloud-kicker">Cloud · Artificial intelligence · Data · DevOps</p>
        <h1>Build the skills behind intelligent cloud systems.</h1>
        <p>
          Intelliafrica Cloud &amp; AI trains professionals in cloud platforms,
          machine learning, data engineering, automation, and secure operations.
          Study AWS, Microsoft Azure, and Google Cloud without a claim of official
          vendor accreditation.
        </p>
        <div className="cloud-actions">
          <Link className="cloud-btn" href="/courses">
            Explore Courses
          </Link>
          <Link className="cloud-btn cloud-btn-ghost" href="/learning-paths">
            Explore Learning Paths
          </Link>
        </div>
      </div>
      <div className="cloud-hero-panel" aria-hidden="true">
        <div className="cloud-node cloud-node-a" />
        <div className="cloud-node cloud-node-b" />
        <div className="cloud-node cloud-node-c" />
        <p>Assess → Learn → Practice → Prepare → Validate → Advance</p>
      </div>
    </section>
  );
}
