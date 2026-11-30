import type { Metadata } from "next";
import Link from "next/link";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { PartnerEnquiryForm } from "@/components/partner/PartnerEnquiryForm";

export const metadata: Metadata = {
  title: "Technology consulting",
  description:
    "Practical technology consulting across AI strategy, architecture, cloud, delivery, governance and enterprise systems.",
  alternates: { canonical: "/consulting" },
};

const services = [
  {
    image: "/institute/service-ai-strategy.jpg",
    title: "AI and digital strategy",
    text: "Define a practical technology and AI strategy aligned to the outcomes you need.",
  },
  {
    image: "/institute/service-architecture.jpg",
    title: "Software and product architecture",
    text: "Turn an idea into a viable product with an architecture and technical approach you can build on.",
  },
  {
    image: "/institute/service-cloud.jpg",
    title: "Cloud strategy and migration",
    text: "Shape the cloud approach and plan a move that fits how the organisation operates.",
  },
  {
    image: "/institute/service-devops.jpg",
    title: "DevOps and delivery improvement",
    text: "Improve how teams build, test and release, so delivery is faster and more reliable.",
  },
  {
    image: "/institute/service-governance.jpg",
    title: "Data and AI governance",
    text: "Put policies, controls and practices in place for trusted, responsible use of data and AI.",
  },
  {
    image: "/institute/service-security.jpg",
    title: "Cybersecurity and responsible AI",
    text: "Strengthen security, manage risk and adopt AI with clear ownership.",
  },
  {
    image: "/institute/service-pmo.jpg",
    title: "Technology PMO and project assurance",
    text: "Provide oversight and assurance so key technology initiatives stay on track.",
  },
  {
    image: "/institute/service-integration.jpg",
    title: "Enterprise systems and integration",
    text: "Improve core systems and connect them so operations, data and service delivery move together.",
  },
] as const;

const steps = [
  { title: "Understand", text: "Clarify the goals, context and the challenges that matter." },
  { title: "Assess", text: "Evaluate the current state, the options and readiness." },
  { title: "Recommend", text: "Set out practical recommendations and a way forward." },
  { title: "Implement", text: "Support delivery, adoption and change in a hands-on way." },
  { title: "Measure", text: "Track progress and outcomes so the change lasts." },
] as const;

const outputs = ["Assessment report", "Target architecture", "Roadmap", "Business case", "Implementation plan"] as const;

const sectors = [
  { title: "Public services", href: "/industries" },
  { title: "Water and utilities", href: "/industries" },
  { title: "Education", href: "/industries" },
  { title: "Mining and agriculture", href: "/industries" },
  { title: "Financial services", href: "/industries" },
] as const;

export default function ConsultingPage() {
  return (
    <div className="px-page">
      <section className="px-page-hero cs-hero">
        <div className="px-wrap cs-hero-grid">
          <div>
            <nav className="cs-crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">›</span>
              <span>Technology consulting</span>
              <span aria-hidden="true">›</span>
              <span aria-current="page">Services</span>
            </nav>
            <h1>
              <span>Turn technology choices into</span>
              <span>
                <em>measurable delivery.</em>
              </span>
            </h1>
            <p className="px-lead">
              Practical technology advisory and delivery support that helps South African organisations make the right
              technology choices and turn them into real business results.
            </p>
            <div className="px-actions">
              <Link className="px-btn" href="#enquire">
                Book a discovery session <span aria-hidden="true">→</span>
              </Link>
              <Link className="px-btn-ghost" href="/contact">
                Discuss your needs
              </Link>
            </div>
          </div>
          <img src="/institute/services-hero.jpg" alt="" />
        </div>
      </section>

      <section className="px-section" aria-labelledby="consulting-services-title">
        <div className="px-wrap">
          <p className="px-kicker">Consulting services</p>
          <h2 id="consulting-services-title">Advice and delivery across the technology journey</h2>
          <div className="px-service-grid cs-cards">
            {services.map((service) => (
              <article key={service.title} className="px-service">
                <img src={service.image} alt="" />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-band" aria-labelledby="engagement-title">
        <div className="px-wrap">
          <p className="px-kicker">How an engagement runs</p>
          <h2 id="engagement-title">From insight to impact</h2>
          <ol className="px-steps px-steps-5">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span>{index + 1}</span>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-section" aria-labelledby="outputs-title">
        <div className="px-wrap">
          <p className="px-kicker">Typical outputs</p>
          <h2 id="outputs-title">Tangible deliverables</h2>
          <p className="px-note">
            An engagement includes the outputs named in its statement of work. These are the kinds of artefacts teams
            use to decide and to deliver.
          </p>
          <ul className="px-stack" aria-label="Typical consulting outputs">
            {outputs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3 className="px-subhead">Sectors</h3>
          <div className="px-sector-row">
            {sectors.map((sector) => (
              <Link key={sector.title} href={sector.href}>
                {sector.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-enquire" id="enquire">
        <div className="px-wrap px-split">
          <div>
            <p className="px-kicker">Get in touch</p>
            <h2>Let&apos;s explore the right technology approach</h2>
            <p>
              Book a discovery call to discuss your goals, challenges and the decision in front of you. Fees follow an
              approved statement of work. Do not include confidential information in this form.
            </p>
          </div>
          <PartnerEnquiryForm
            kind="CONSULTING"
            source="/consulting"
            title="Talk to a consultant"
            intro="Tell us what you need to decide or deliver."
            serviceLabel="How can we help?"
            services={services.map((service) => service.title)}
            messageLabel="What decision or outcome are you working towards?"
            submitLabel="Send message"
          />
        </div>
      </section>
      <InstituteFooter />
    </div>
  );
}
