import type { Metadata } from "next";
import Link from "next/link";
import { InstituteFooter } from "@/components/institute/InstituteFooter";

export const metadata: Metadata = {
  title: "About",
  description:
    "IntelliAfrica trains people, builds software, and advises organisations. Leadership names and contact details are published only after they are confirmed.",
  alternates: { canonical: "/about" },
};

const offers = [
  {
    title: "Academy",
    text: "Software and AI programmes with a stated credential. None of the current catalogue is a QCTO award.",
    href: "/training",
  },
  {
    title: "Software development",
    text: "Delivery from an idea through design, build, deploy and support.",
    href: "/software-development",
  },
  {
    title: "Consulting",
    text: "Practical advice on strategy, architecture, cloud, data, delivery and governance.",
    href: "/consulting",
  },
] as const;

const steps = ["Discover", "Design", "Build", "Deploy", "Support"] as const;

export default function AboutPage() {
  return (
    <div className="px-page">
      <section className="px-page-hero">
        <div className="px-wrap">
          <p className="px-kicker">About IntelliAfrica</p>
          <h1>Train talent. Build software. Transform organisations.</h1>
          <p className="px-lead">
            IntelliAfrica works with teams that need people who can deliver software, software that is actually built,
            and advice that stays tied to that delivery.
          </p>
        </div>
      </section>

      <section className="px-section" aria-labelledby="about-work">
        <div className="px-wrap">
          <h2 id="about-work">The work</h2>
          <div className="px-service-grid">
            {offers.map((offer) => (
              <article key={offer.title} className="px-service">
                <h3>{offer.title}</h3>
                <p>{offer.text}</p>
                <Link href={offer.href}>Open {offer.title.toLowerCase()}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-band" aria-labelledby="about-steps">
        <div className="px-wrap">
          <h2 id="about-steps">How an engagement runs</h2>
          <ol className="px-steps px-steps-5">
            {steps.map((step, index) => (
              <li key={step}>
                <span>{index + 1}</span>
                <strong>{step}</strong>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-section" aria-labelledby="about-published">
        <div className="px-wrap">
          <h2 id="about-published">What is not on this page yet</h2>
          <ul className="px-stack">
            <li>Leadership names, biographies and qualifications, until they are approved for publication.</li>
            <li>Named clients and project references. Case studies stay labelled as concepts until a client approves them.</li>
            <li>A phone number, email address, office and social profiles. Those are published on the contact page only after IntelliAfrica confirms them.</li>
          </ul>
          <p>
            <Link className="px-btn" href="/contact">
              Contact the team <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>
      <InstituteFooter />
    </div>
  );
}
