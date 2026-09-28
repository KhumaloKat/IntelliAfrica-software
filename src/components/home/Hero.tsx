import Link from "next/link";
import { heroVideo } from "@/lib/data";

export function Hero() {
  return (
    <section className="section main-banner" id="top" data-section="section1">
      <video
        autoPlay
        muted
        loop
        playsInline
        id="bg-video"
        width={1920}
        height={1080}
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="video-overlay header-text">
        <div className="container">
          <div className="caption">
            <div className="ia-badge">
              <span className="ia-badge-dot" aria-hidden="true"></span>
              Drone training • Applications • IT solutions
            </div>
            <h2>
              Professional <span>Drone Training</span> &amp; Applications
            </h2>
            <p>
              IntelliAfrica is a drone technology and training platform for
              professional operations, industry applications, practical skills,
              and IT solutions. Learn drone systems, computer vision,
              inspection, mapping, and emerging aerial technology.
            </p>
            <div className="hero-actions">
              <div className="main-button-red">
                <Link href="/courses">Explore Courses</Link>
              </div>
              <div className="main-button-yellow">
                <a href="#applications">Discover Drone Applications</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
