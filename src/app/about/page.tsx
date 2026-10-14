import { aboutContent, site } from "@/lib/data";
import { GeoAbout } from "@/components/geo/GeoAbout";
import { GeoFooter } from "@/components/geo/GeoFooter";

export const metadata = {
  title: "About",
  description: `About ${site.name}: drones, GIS and spatial solutions for South Africa.`,
};

export default function AboutPage() {
  return (
    <div className="ge-page">
      <GeoAbout />
      <section className="ge-section">
        <div className="container">
          {aboutContent.sections.map((section) => (
            <p key={section.title}>
              <strong>{section.title}. </strong>
              {section.body}
            </p>
          ))}
        </div>
      </section>
      <GeoFooter />
    </div>
  );
}
