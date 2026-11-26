import Link from "next/link";
import { InstituteFooter } from "@/components/institute/InstituteFooter";

const offers = [
  {
    id: "academy",
    href: "/training",
    title: "Academy",
    text: "Industry-aligned training that builds in-demand, job-ready tech skills.",
    tone: "mint",
  },
  {
    id: "engineering",
    href: "/software-development",
    title: "Digital Engineering",
    text: "Custom software solutions from idea to production, built for real impact.",
    tone: "cream",
  },
  {
    id: "consulting",
    href: "/consulting",
    title: "Consulting",
    text: "Technology strategy and digital transformation to achieve measurable results.",
    tone: "sky",
  },
] as const;

const lifecycle = [
  { icon: "fa-search", title: "Discover", text: "Understand goals, users and context." },
  { icon: "fa-pencil", title: "Design", text: "Shape the right solution and experience." },
  { icon: "fa-code", title: "Build", text: "Develop, test and ready for use." },
  { icon: "fa-rocket", title: "Deploy", text: "Launch with confidence." },
  { icon: "fa-headphones", title: "Support", text: "Keep solutions reliable and effective." },
] as const;

const industries = [
  {
    title: "Government & Utilities",
    text: "Digital solutions and skills development for more efficient, responsive and inclusive services.",
    tone: "sky",
    icon: "fa-university",
  },
  {
    title: "Education",
    text: "Technology and training to strengthen learning, operations and student outcomes.",
    tone: "cream",
    icon: "fa-graduation-cap",
  },
  {
    title: "Mining & Agriculture",
    text: "Practical, data-driven solutions to improve productivity, safety and sustainability.",
    tone: "mint",
    icon: "fa-leaf",
  },
] as const;

const reasons = [
  {
    icon: "fa-laptop",
    title: "Three complementary services",
    text: "Training, software and consulting under one trusted brand.",
  },
  {
    icon: "fa-users",
    title: "Experienced, multidisciplinary teams",
    text: "Practitioners with real-world industry experience.",
  },
  {
    icon: "fa-shield",
    title: "A practical, impact-focused approach",
    text: "Solutions and skills that address real organisational needs.",
  },
] as const;

export function PartnerHome() {
  return (
    <div className="ia-home">
      <section className="px-hero">
        <div className="px-wrap px-hero-grid">
          <div>
            <h1>
              Train talent. Build software.{" "}
              <span className="px-teal">Transform organisations.</span>
            </h1>
            <p className="px-lead">Practical training and end-to-end digital delivery.</p>
            <div className="px-actions">
              <Link className="px-btn" href="/#offers">
                Explore services <span aria-hidden="true">→</span>
              </Link>
              <Link className="px-btn px-btn-ghost" href="/software-development#enquire">
                <i className="fa fa-comments-o" aria-hidden="true" /> Discuss a project
              </Link>
            </div>
          </div>
          <div className="px-hero-art" aria-hidden="true">
            <div className="px-orbit" />
            <div className="px-orbit px-orbit-gold" />
            <img src="/intelliafrica-logo.png" alt="" />
            <span className="px-chip px-chip-code">&lt;/&gt;</span>
            <span className="px-chip px-chip-cloud">
              <i className="fa fa-cloud" />
            </span>
            <span className="px-chip px-chip-node">
              <i className="fa fa-microchip" />
            </span>
          </div>
        </div>
      </section>

      <section id="offers" className="px-offers-section" aria-labelledby="offers-title">
        <div className="px-wrap">
          <h2 id="offers-title" className="px-sr">
            Services
          </h2>
          <div className="px-offers">
            {offers.map((offer) => (
              <Link key={offer.id} id={offer.id} href={offer.href} className={`px-offer ${offer.tone}`}>
                <span className="px-offer-icon" aria-hidden="true">
                  {offer.id === "academy" ? <i className="fa fa-graduation-cap" /> : null}
                  {offer.id === "engineering" ? <i className="fa fa-code" /> : null}
                  {offer.id === "consulting" ? <i className="fa fa-cubes" /> : null}
                </span>
                <span className="px-offer-copy">
                  <strong>{offer.title}</strong>
                  <span>{offer.text}</span>
                </span>
                <span className="px-offer-go" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-band" aria-labelledby="lifecycle-title">
        <div className="px-wrap">
          <p className="px-kicker">Our delivery lifecycle</p>
          <h2 id="lifecycle-title">From idea to lasting impact.</h2>
          <ol className="px-lifecycle">
            {lifecycle.map((step, index) => (
              <li key={step.title}>
                <span className="px-step-icon" aria-hidden="true">
                  <i className={`fa ${step.icon}`} />
                </span>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
                {index < lifecycle.length - 1 ? <span className="px-step-arrow" aria-hidden="true">→</span> : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-industries" aria-labelledby="industries-title">
        <div className="px-wrap px-industries-grid">
          <div>
            <p className="px-kicker">Industries we serve</p>
            <h2 id="industries-title">Technology for real-world impact.</h2>
            <p>
              We work with organisations across key sectors to solve meaningful challenges and create lasting value.
            </p>
          </div>
          {industries.map((industry) => (
            <Link key={industry.title} href="/industries" className={`px-industry ${industry.tone}`}>
              <span className="px-offer-icon" aria-hidden="true">
                <i className={`fa ${industry.icon}`} />
              </span>
              <strong>{industry.title}</strong>
              <span>{industry.text}</span>
              <span className="px-offer-go" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="case-study" className="px-case" aria-labelledby="case-title">
        <div className="px-wrap px-case-grid">
          <div>
            <p className="px-kicker">Case study</p>
            <h2 id="case-title">A digital solution that improves service delivery</h2>
            <p>
              An illustrative example of a portal that brings service requests, field work and asset information into
              one place for a public-sector team. Client names and project evidence are published only after approval.
            </p>
            <Link className="px-text-link" href="/case-studies/utility-operations-portal">
              Read the concept <span aria-hidden="true">→</span>
            </Link>
          </div>
          <img
            src="/institute/team-session.jpg"
            alt="Three professionals reviewing a plan together around a table"
          />
        </div>
      </section>

      <section className="px-why" aria-labelledby="why-title">
        <div className="px-wrap">
          <p className="px-kicker">Why organisations work with us</p>
          <h2 id="why-title">A trusted technology partner.</h2>
          <ul className="px-reasons">
            {reasons.map((reason) => (
              <li key={reason.title}>
                <span aria-hidden="true">
                  <i className={`fa ${reason.icon}`} />
                </span>
                <strong>{reason.title}</strong>
                <p>{reason.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-close-wrap" aria-labelledby="close-title">
        <div className="px-wrap">
          <div className="px-close">
            <div>
              <h2 id="close-title">Let&apos;s build what&apos;s next together.</h2>
              <p>
                Explore our services or talk to our team about your training, software or digital transformation needs.
              </p>
            </div>
            <div className="px-actions">
              <Link className="px-btn" href="/#offers">
                Explore services <span aria-hidden="true">→</span>
              </Link>
              <Link className="px-btn px-btn-ghost px-btn-on-dark" href="/software-development#enquire">
                <i className="fa fa-comments-o" aria-hidden="true" /> Discuss a project
              </Link>
            </div>
          </div>
        </div>
      </section>

      <InstituteFooter />
    </div>
  );
}
