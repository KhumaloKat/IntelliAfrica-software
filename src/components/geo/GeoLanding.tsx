import Image from "next/image";
import Link from "next/link";
import { contactInfo } from "@/lib/data";
import {
  capabilities,
  geo,
  trainingTracks,
  trustedAudiences,
} from "@/lib/geoelevate";
import { GeoAbout } from "@/components/geo/GeoAbout";
import { GeoArcGisMap } from "@/components/geo/GeoArcGisMap";
import { GeoContactForm } from "@/components/geo/GeoContactForm";
import { GeoProjects } from "@/components/geo/GeoProjects";
import { GeoFooter } from "@/components/geo/GeoFooter";
import { GeoIcon } from "@/components/geo/GeoIcons";

export function GeoLanding() {
  return (
    <div className="ge-page">
      <section className="ge-hero" id="top">
        <div className="ge-hero-media ge-hero-media-desktop">
          <Image
            src="/images/geo/drone-mapping-dam-city.png"
            alt="Drone mapping over a dam and city"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="ge-hero-media ge-hero-media-mobile">
          <Image
            src="/images/geo/drone-monitoring-dam-network.jpg"
            alt="Drone monitoring over a dam and South Africa network map"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="ge-hero-inner">
          <div className="ge-hero-copy">
            <h1>
              Spatial Intelligence
              <br />
              for a Safer, <em>Smarter</em>
              <br />
              and More Resilient South Africa
            </h1>
            <p className="ge-kicker">{geo.heroKicker}</p>
            <p className="ge-lead">{geo.heroLead}</p>
            <div className="ge-actions">
              <Link className="ge-btn" href="/services">
                Our Services <span aria-hidden="true">→</span>
              </Link>
              <Link className="ge-btn ge-btn-ghost" href="/about">
                <span className="ge-play" aria-hidden="true" />
                About us
              </Link>
            </div>
          </div>
        </div>
        <nav className="ge-hero-icons" aria-label="Services">
          {capabilities.map((item) => (
            <Link key={item.href} href={item.href}>
              <GeoIcon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </section>

      <section className="ge-ground" id="from-the-ground">
        <div className="ge-ground-photo">
          <Image
            src="/images/geo/ge-hero-worker.jpg"
            alt="Field surveyor using a tablet with a mapping drone overhead"
            width={900}
            height={1200}
          />
          <p>
            From the Ground
            <br />
            to Greater Possibilities
          </p>
        </div>
        <div className="ge-trusted">
          <strong>{geo.trusted}</strong>
          <ul>
            {trustedAudiences.map((item) => (
              <li key={item.label}>
                <GeoIcon name={item.icon} />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GeoAbout showBanner={false} />

      <GeoProjects showCareers={false} />

      <section className="ge-section ge-training" id="training">
        <div className="container ge-split">
          <Image
            src="/images/geo/ge-training.jpg"
            alt="GIS training classroom"
            width={960}
            height={640}
          />
          <div>
            <p className="ge-kicker">Esri training &amp; certification</p>
            <h2>Empowering people with the skills to build a spatially enabled South Africa</h2>
            {trainingTracks.map((track) => (
              <div key={track.title} className="ge-track">
                <h3>{track.title}</h3>
                <p>{track.text}</p>
              </div>
            ))}
            <Link className="ge-btn" href="/training">
              View training
            </Link>
          </div>
        </div>
      </section>

      <section className="ge-section" id="contact">
        <div className="container ge-split">
          <GeoContactForm />
          <aside className="ge-office">
            <h3>Head office</h3>
            <p>{contactInfo.address}</p>
            <p>{contactInfo.phone}</p>
            <p>
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </p>
            <p>Business hours: Monday–Friday, 08:00–17:00</p>
            <GeoArcGisMap />
          </aside>
        </div>
      </section>

      <GeoFooter />
    </div>
  );
}
