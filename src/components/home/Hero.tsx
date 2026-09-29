import Link from "next/link";
import { CloudScene } from "@/components/home/CloudScene";

export function Hero() {
  return (
    <section className="section main-banner" id="top" data-section="section1">
      <div className="video-overlay header-text">
        <CloudScene />
        <div className="container">
          <div className="caption">
            <div className="ia-badge">
              <span className="ia-badge-dot" aria-hidden="true"></span>
              Cloud · Artificial intelligence · Data · DevOps
            </div>
            <h2>
              Professional <span>Cloud &amp; AI</span> Training
            </h2>
            <p>
              Intelliafrica Cloud &amp; AI is a training platform for cloud
              platforms, machine learning, data, automation, and secure
              operations. Study AWS, Microsoft Azure, and Google Cloud as
              technologies, without a claim of official vendor accreditation.
            </p>
            <div className="hero-actions">
              <div className="main-button-red">
                <Link href="/courses">Explore Courses</Link>
              </div>
              <div className="main-button-yellow">
                <a href="#applications">Discover Training Areas</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
