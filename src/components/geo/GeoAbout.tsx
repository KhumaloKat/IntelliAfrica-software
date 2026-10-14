import Image from "next/image";
import { differentiators, geo, stats, values } from "@/lib/geoelevate";
import { GeoIcon } from "@/components/geo/GeoIcons";

export function GeoAbout({ showBanner = true }: { showBanner?: boolean }) {
  return (
    <section className="ge-about" id={showBanner ? "about" : "values"}>
      {showBanner ? (
        <div className="ge-about-banner">
          <img
            className="ge-about-bg"
            src="/images/geo/ge-about-connected-v2.jpg"
            alt=""
          />
          <div className="ge-about-banner-inner">
            <div className="container">
              <h2>Leading geospatial innovation for a better South Africa</h2>
              <p>
                {geo.legalName} is a South African geospatial technology company specialising in
                drone applications, Esri ArcGIS solutions, spatial data services, asset management
                and professional training.
              </p>
              <div className="ge-about-stats">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
      <div className="container ge-about-body">
        <p className="ge-section-label">Our values</p>
        <div className="ge-values">
          {values.map((value) => (
            <div key={value.title} className="ge-value">
              <span className="ge-value-icon">
                <GeoIcon name={value.icon} />
              </span>
              <strong>{value.title}</strong>
              <p>{value.text}</p>
            </div>
          ))}
        </div>
        <p className="ge-section-label">Our differentiators</p>
        <div className="ge-diffs">
          {differentiators.map((item) => (
            <article key={item.title} className="ge-diff">
              <Image src={item.image} alt="" width={480} height={320} />
              <div>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
