import type { Metadata } from "next";
import Link from "next/link";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { PartnerEnquiryForm } from "@/components/partner/PartnerEnquiryForm";

export const metadata: Metadata = {
  title: "Software development",
  description:
    "Custom web and mobile products, SaaS, AI applications, integrations and cloud delivery for organisations.",
  alternates: { canonical: "/software-development" },
};

const services = [
  {
    icon: "fa-code",
    title: "Custom web applications and portals",
    text: "Web applications and secure portals shaped around your processes, users and goals.",
  },
  {
    icon: "fa-mobile",
    title: "Mobile applications",
    text: "Purpose-built apps for customers, staff and field teams on Android and iOS.",
  },
  {
    icon: "fa-cubes",
    title: "SaaS and product engineering",
    text: "Design, build and evolve scalable SaaS products and digital platforms.",
  },
  {
    icon: "fa-lightbulb-o",
    title: "AI applications and agent workflows",
    text: "Practical, business-focused AI applications and agent workflows that automate tasks.",
  },
  {
    icon: "fa-exchange",
    title: "APIs and enterprise integration",
    text: "APIs and integrations that connect your applications, data and third-party systems.",
  },
  {
    icon: "fa-cloud",
    title: "Cloud, DevOps and modernisation",
    text: "Cloud-ready delivery, DevOps practices and modernisation of existing systems.",
  },
] as const;

const steps = [
  { title: "Discover", text: "Understand the problem, users and desired outcomes." },
  { title: "Plan", text: "Define scope, priorities and a practical roadmap." },
  { title: "Design", text: "Turn requirements into clear, user-centred designs." },
  { title: "Build", text: "Develop the solution in iterative, transparent sprints." },
  { title: "Test", text: "Validate quality, security and performance before release." },
  { title: "Operate", text: "Deploy, monitor and improve the system in real use." },
] as const;

const stack = ["Web", "Mobile", "Backend", "Databases", "Cloud", "DevOps", "Security", "Integration"] as const;

const models = [
  {
    title: "Project delivery",
    text: "A defined scope, timeline and outcome, managed through to release.",
  },
  {
    title: "Dedicated team",
    text: "A multidisciplinary team that works as an extension of your organisation.",
  },
  {
    title: "Team augmentation",
    text: "Specialist talent that joins your existing team to add capability.",
  },
] as const;

const questions = [
  {
    q: "What types of software do you build?",
    a: "Custom web applications and portals, mobile apps, SaaS products, AI applications and agents, APIs and integrations, and cloud or DevOps modernisation. The shape of the work is agreed after discovery.",
  },
  {
    q: "How do you approach a new project?",
    a: "Discovery comes first, then plan, design, build, test and operate. Scope, price and timeline are confirmed in a statement of work before build starts.",
  },
  {
    q: "Will we own the source code?",
    a: "Source ownership is set in the statement of work. The usual arrangement is that you own the application code delivered for your organisation.",
  },
  {
    q: "Can you work with our existing systems?",
    a: "Yes. Connecting to systems you already run is part of the work when discovery shows it is needed.",
  },
  {
    q: "What ongoing support do you offer after launch?",
    a: "Fixes, small improvements and operational support can continue after launch under a separate agreement. The level of cover is chosen with you.",
  },
] as const;

export default function SoftwareDevelopmentPage() {
  return (
    <div className="px-page">
      <section className="px-page-hero">
        <div className="px-wrap px-page-hero-grid">
          <div>
            <p className="px-kicker">Software development</p>
            <h1>Software designed around the way your organisation works</h1>
            <p className="px-lead">
              We design, build and support custom web and mobile products, enterprise platforms, AI-enabled solutions,
              and the integrations that bring your systems together.
            </p>
            <div className="px-actions">
              <Link className="px-btn" href="#enquire">
                Start a software discovery <span aria-hidden="true">→</span>
              </Link>
              <a className="px-btn px-btn-ghost" href="#process">
                See the delivery process
              </a>
            </div>
          </div>
          <img
            src="/images/cloud/software-engineering.jpg"
            alt="A laptop on a desk with source code open in an editor"
          />
        </div>
      </section>

      <section id="process" className="px-band" aria-labelledby="process-title">
        <div className="px-wrap">
          <p className="px-kicker">Our delivery process</p>
          <h2 id="process-title">A clear path from idea to impact</h2>
          <ol className="px-steps">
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

      <section className="px-section" aria-labelledby="services-title">
        <div className="px-wrap">
          <p className="px-kicker">What we build</p>
          <h2 id="services-title">Software development services</h2>
          <ul className="px-stack" aria-label="Technology areas">
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="px-service-grid">
            {services.map((service) => (
              <article key={service.title} className="px-service">
                <span className="px-offer-icon" aria-hidden="true">
                  <i className={`fa ${service.icon}`} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-band" aria-labelledby="concept-title">
        <div className="px-wrap px-concept">
          <div>
            <p className="px-kicker">Illustrative concept</p>
            <h2 id="concept-title">Utility operations portal</h2>
            <p>
              A concept example of a secure portal for a utility organisation to manage field operations, service
              requests and asset information. This is not a client project. Evidence is added only after a client
              approves publication.
            </p>
            <ul>
              <li>Field team coordination and work orders</li>
              <li>Service request tracking and updates</li>
              <li>Asset and location information</li>
            </ul>
          </div>
          <img
            src="/institute/team-session.jpg"
            alt="Three professionals reviewing a plan together around a table"
          />
        </div>
      </section>

      <section className="px-section" aria-labelledby="models-title">
        <div className="px-wrap">
          <p className="px-kicker">How we can work</p>
          <h2 id="models-title">Engagement models</h2>
          <div className="px-service-grid px-service-grid-3">
            {models.map((model) => (
              <article key={model.title} className="px-service">
                <h3>{model.title}</h3>
                <p>{model.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-section" aria-labelledby="faq-title">
        <div className="px-wrap px-split">
          <div>
            <p className="px-kicker">Questions</p>
            <h2 id="faq-title">Frequently asked questions</h2>
          </div>
          <div className="px-faqs">
            {questions.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-enquire">
        <div className="px-wrap px-split">
          <div>
            <p className="px-kicker">Next step</p>
            <h2>Let&apos;s talk about your software needs</h2>
            <p>
              Tell us about the problem, the people who will use the system, and any systems it needs to connect to.
              We will reply about a discovery conversation. Do not include confidential information in this form.
            </p>
          </div>
          <PartnerEnquiryForm
            kind="SOFTWARE"
            source="/software-development"
            title="Enquire about a software project"
            intro="Scope and pricing are confirmed after discovery."
            serviceLabel="What do you need?"
            services={["Not sure yet", ...services.map((service) => service.title)]}
            messageLabel="What problem should the software solve?"
            submitLabel="Send enquiry"
          />
        </div>
      </section>
      <InstituteFooter />
    </div>
  );
}
