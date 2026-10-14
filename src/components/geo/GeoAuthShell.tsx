import { GeoFooter } from "@/components/geo/GeoFooter";
import { GeoPageHero } from "@/components/geo/GeoPageHero";

export function GeoAuthShell({
  eyebrow,
  title,
  lead,
  image = "/images/geo/ge-drones.jpg",
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="ge-page">
      <GeoPageHero
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        image={image}
      />
      <section className="ge-section">
        <div className="container ge-auth-wrap">{children}</div>
      </section>
      <GeoFooter />
    </div>
  );
}
