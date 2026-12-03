import type { Metadata } from "next";
import Link from "next/link";
import { InstituteFooter } from "@/components/institute/InstituteFooter";

const sectors = [
  {
    title: "Public services",
    image: "/institute/consulting-workshop.jpg",
    alt: "A team reviewing a technology plan together",
    paragraphs: [
      "Training and advisory for departments that need clearer project control, ICT governance, and a written way to use AI.",
      "A published programme, a cohort for a named group, or advice before a build. Client names are listed only when a reference has been approved.",
    ],
  },
  {
    title: "Education",
    image: "/institute/home-training.jpg",
    alt: "An instructor leading a classroom session",
    paragraphs: [
      "Programmes for academic and professional teams that will work with software, data, and AI in their own roles.",
      "The same catalogue used for organisations: foundations through delivery, with dates confirmed in writing.",
    ],
  },
  {
    title: "Mining",
    image: "/institute/home-sectors.jpg",
    alt: "Professionals from operations and leadership standing together",
    paragraphs: [
      "Capability for teams that keep operations, data, and delivery in view — from a first coding cohort to a decision on architecture.",
      "We describe the kind of work, not a client list. Scope and dates are agreed before a cohort starts.",
    ],
  },
  {
    title: "Agriculture",
    image: "/institute/team-session.jpg",
    alt: "A working session around laptops",
    paragraphs: [
      "Practical programmes and advisory for organisations that run seasonal, field, and supply operations.",
      "Software, data, and AI from one catalogue, taught as a cohort or reviewed as a written recommendation.",
    ],
  },
  {
    title: "Water and utilities",
    image: "/institute/service-cloud.jpg",
    alt: "An engineer reviewing systems in a server environment",
    paragraphs: [
      "Project, asset, and technology leadership for organisations that run essential services.",
      "Cloud, delivery, and testing sit in the same offer as the academy. Software development is taught here; it is not a separate service.",
    ],
  },
  {
    title: "Financial services",
    image: "/institute/corporate-hero.jpg",
    alt: "Leaders reviewing a plan on paper",
    paragraphs: [
      "Governance, risk, and delivery support for institutions modernising technology and reporting.",
      "Advise first when the next step is a decision. Train a named group when the catalogue already covers the work.",
    ],
  },
] as const;

const routes = [
  {
    title: "Start a programme",
    text: "Open a published programme from the first reading through a cohort.",
    image: "/institute/academy-hero.jpg",
    href: "/learners",
  },
  {
    title: "Advise first",
    text: "Make the next technology decision clearer before a build or a cohort.",
    image: "/institute/consulting-workshop.jpg",
    href: "/consulting",
  },
  {
    title: "Train a team",
    text: "Run a closed cohort for a named group, with dates confirmed in writing.",
    image: "/institute/offer-team.jpg",
    href: "/corporate-training",
  },
] as const;

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Training and consulting for public services, education, mining, agriculture, utilities and financial services.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <div className="px-page in-page">
      <section className="in-intro">
        <div className="px-wrap">
          <p className="px-kicker">Industries</p>
          <h1>How we work with the sectors we name</h1>
          <p className="in-lead">
            Government, education, mining, agriculture, utilities, and financial services. The work is a published
            programme, advice on a technology decision, or training for a named group.
          </p>
        </div>
      </section>

      <section className="in-routes" aria-label="How we help a sector">
        <div className="px-wrap in-routes-grid">
          {routes.map((item, index) => (
            <article key={item.title}>
              <img src={item.image} alt="" />
              <h2>
                {index + 1}. {item.title}
              </h2>
              <p>{item.text}</p>
              <Link href={item.href}>
                Open <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {sectors.map((sector, index) => (
        <section className={index % 2 === 1 ? "in-row is-flip" : "in-row"} key={sector.title}>
          <div className="px-wrap in-row-inner">
            <div className="in-copy">
              <h2>{sector.title}</h2>
              {sector.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="in-photo">
              <img src={sector.image} alt={sector.alt} />
            </div>
          </div>
        </section>
      ))}

      <section className="in-close">
        <div className="px-wrap">
          <h2>Talk about a programme or a decision</h2>
          <p>Fees follow an approved statement of work. Do not include confidential information in a first message.</p>
          <Link className="px-btn" href="/contact">
            Talk to the team
          </Link>
        </div>
      </section>
      <InstituteFooter />
    </div>
  );
}
