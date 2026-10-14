import { site } from "@/lib/data";
import { GeoFooter } from "@/components/geo/GeoFooter";
import { GeoPageHero } from "@/components/geo/GeoPageHero";
import { GeoProjects } from "@/components/geo/GeoProjects";

export const metadata = {
  title: "Projects",
  description: `${site.name} project delivery and the people who do the work.`,
};

export default function ProjectsPage() {
  return (
    <div className="ge-page">
      <GeoPageHero
        eyebrow="Projects and careers"
        title="Work we deliver, and the people who deliver it"
        lead="Reference-style programmes for municipal GIS, water networks and environmental mapping, plus the core roles we hire and contract."
        image="/images/geo/ge-infrastructure.jpg"
      />
      <GeoProjects />
      <GeoFooter />
    </div>
  );
}
