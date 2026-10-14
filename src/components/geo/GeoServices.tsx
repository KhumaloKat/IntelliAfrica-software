import Image from "next/image";
import { sectors, services } from "@/lib/geoelevate";
import { GeoIcon } from "@/components/geo/GeoIcons";

export function GeoServices({
  showDeliverables = true,
}: {
  showDeliverables?: boolean;
}) {
  const sectorTitle = (slug: string) =>
    sectors.find((sector) => sector.slug === slug)?.title ?? slug;

  return (
    <section className="ge-services" id="services">
      <div className="container">
        <header className="ge-block-head">
          <p>Sectors</p>
          <h2>Where we work</h2>
        </header>
        <div className="ge-sectors" id="sectors">
          {sectors.map((sector) => (
            <article key={sector.slug} className="ge-sector" id={sector.slug}>
              <Image src={sector.image} alt="" width={640} height={400} />
              <span>{sector.title}</span>
            </article>
          ))}
        </div>
      </div>
      <div className="ge-services-head">
        <div className="container">
          <p>Services</p>
          <h2>What we deliver</h2>
          <span>Integrated geospatial solutions for real-world impact</span>
        </div>
      </div>
      <div className="container">
        <div className="ge-services-grid">
          {services.map((service) => (
            <article key={service.id} className="ge-service-card" id={service.id}>
              <span className="ge-service-icon">
                <GeoIcon name={service.icon} />
              </span>
              <h3>{service.title}</h3>
              <p className="ge-service-lead">{service.text}</p>
              {showDeliverables ? (
                <ul>
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              <p className="ge-service-sectors">
                {service.sectors.map((slug) => (
                  <a key={slug} href={`#${slug}`}>
                    {sectorTitle(slug)}
                  </a>
                ))}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
