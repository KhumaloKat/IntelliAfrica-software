import Image from "next/image";

export function GeoPageHero({
  eyebrow,
  title,
  lead,
  image = "/images/geo/ge-hero.jpg",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  image?: string;
}) {
  return (
    <section className="ge-page-hero">
      <Image src={image} alt="" fill priority sizes="100vw" />
      <div className="container">
        <p className="ge-kicker">{eyebrow}</p>
        <h1>{title}</h1>
        {lead ? <p className="ge-lead">{lead}</p> : null}
      </div>
    </section>
  );
}
