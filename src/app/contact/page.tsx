import Image from "next/image";
import { contactInfo, site } from "@/lib/data";
import { GeoContactForm } from "@/components/geo/GeoContactForm";
import { GeoFooter } from "@/components/geo/GeoFooter";
import { GeoPageHero } from "@/components/geo/GeoPageHero";

export const metadata = {
  title: "Contact",
  description: `Contact ${site.name} for proposals, RFQs and training.`,
};

export default function ContactPage() {
  return (
    <div className="ge-page">
      <GeoPageHero
        eyebrow="Contact"
        title="Tell us about the project"
        lead="Use this form for proposals, municipal RFQs, Esri training cohorts and consortium conversations."
        image="/images/geo/ge-field.jpg"
      />
      <section className="ge-section">
        <div className="container ge-split">
          <GeoContactForm heading="Request a proposal" />
          <aside className="ge-office">
            <h3>Head office</h3>
            <p>{contactInfo.address}</p>
            <p>{contactInfo.phone}</p>
            <p>
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </p>
            <p>Monday–Friday, 08:00–17:00</p>
            <div className="ge-map">
              <Image src="/images/geo/ge-sa-map.jpg" alt="" width={640} height={360} />
            </div>
          </aside>
        </div>
      </section>
      <GeoFooter />
    </div>
  );
}
