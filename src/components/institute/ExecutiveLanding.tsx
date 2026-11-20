import Link from "next/link";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { Reveal } from "@/components/ui/Reveal";
import { contactInfo } from "@/lib/data";
import "@/styles/institute-executive.css";

const enquiryHref = "/contact?type=EXECUTIVE&from=/executive-education";

const programmes = [
  {
    icon: "fa-gavel",
    title: "Board-level AI governance",
    text: "Oversight responsibilities, policies and the questions a board should ask.",
  },
  {
    icon: "fa-compass",
    title: "Executive AI strategy",
    text: "Use cases, investment choices and how value will be measured.",
  },
  {
    icon: "fa-sitemap",
    title: "CIO and CTO leadership",
    text: "Technology leadership for people accountable for delivery and risk.",
  },
  {
    icon: "fa-line-chart",
    title: "Digital investment and risk",
    text: "How to compare technology options without treating a tool as the strategy.",
  },
  {
    icon: "fa-briefcase",
    title: "Project sponsorship",
    text: "What sponsors own across benefits, decisions and escalation.",
  },
  {
    icon: "fa-lightbulb-o",
    title: "Custom executive retreats",
    text: "A private programme built around one leadership decision.",
  },
] as const;

const approach = [
  {
    photo: "/institute/consulting-workshop.jpg",
    title: "Decision-first design",
    text: "Each programme starts from a leadership decision rather than a syllabus, so every session stays tied to a real choice.",
  },
  {
    photo: "/institute/academy-executive.jpg",
    title: "Private or open cohorts",
    text: "Run a programme for one board or leadership team, or join a mixed cohort once dates are confirmed.",
  },
  {
    photo: "/institute/team-session.jpg",
    title: "Practical outputs",
    text: "Leave with questions, policies and decision notes your team can use at its next meeting.",
  },
  {
    photo: "/institute/academy-ai-law.jpg",
    title: "Clear award status",
    text: "Outcomes, facilitator credentials and any award are published with a programme only after approval.",
  },
] as const;

const audiences = [
  {
    title: "Boards and directors",
    text: "Oversight of AI, digital investment and risk, with the questions to put to management.",
  },
  {
    title: "CIOs and CTOs",
    text: "Technology leadership for people accountable for delivery, risk and value.",
  },
  {
    title: "Project sponsors",
    text: "A clear view of what sponsors own across benefits, decisions and escalation.",
  },
  {
    title: "Public-sector and institutional leaders",
    text: "Governance language for departments that must show control and responsible use of AI.",
  },
] as const;

export function ExecutiveLanding() {
  return (
    <div className="ia-public ia-exec">
      <section className="ia-exec-hero-wrap">
        <div
          className="ia-exec-hero"
          style={{ backgroundImage: "url(/institute/academy-executive.jpg)" }}
        >
          <div className="ia-exec-hero-veil" aria-hidden="true" />
          <div className="ia-exec-hero-inner">
            <p className="ia-exec-eyebrow is-light ia-exec-in">Executive education</p>
            <h1 className="ia-exec-in is-d2">Lead digital change with clarity and accountability</h1>
            <p className="ia-exec-hero-lead ia-exec-in is-d3">
              Practical learning for boards, directors, CIOs, CTOs and project sponsors. Outcomes
              and facilitator credentials are published with each programme once they are approved.
            </p>
            <div className="ia-exec-hero-actions ia-exec-in is-d4">
              <Link className="ia-exec-btn" href={enquiryHref}>
                Request an executive programme
              </Link>
              <a className="ia-exec-btn ghost" href="#programmes">
                See programmes
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="ia-exec-split">
        <div className="ia-exec-container ia-exec-split-grid">
          <Reveal from="left" className="ia-exec-split-media">
            <img
              src="/institute/hero-advisor.jpg"
              alt="Advisor reviewing a tablet with a colleague"
              loading="lazy"
            />
          </Reveal>
          <Reveal from="right" delay={120} className="ia-exec-split-copy">
            <p className="ia-exec-eyebrow">What we do</p>
            <h2>Practical learning for the people who carry the decision</h2>
            <p>
              Executive education from IntelliAfrica is short, focused and built around the choices
              leaders actually face: how to govern AI, where to invest, and what a sponsor owns
              when a project is at risk. Programmes can be private to your leadership team or
              scheduled for a mixed cohort.
            </p>
            <Link className="ia-exec-btn" href={enquiryHref}>
              Talk to us
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="ia-exec-programmes" id="programmes">
        <div className="ia-exec-container">
          <Reveal className="ia-exec-head">
            <p className="ia-exec-eyebrow">Programmes</p>
            <h2>Executive programmes built around real leadership decisions</h2>
            <p>Choose a focus below, or ask for a private programme shaped around your own.</p>
          </Reveal>
          <ul className="ia-exec-cards">
            {programmes.map((item, index) => (
              <Reveal as="li" key={item.title} delay={(index % 3) * 90}>
                <article className="ia-exec-card">
                  <span className="ia-exec-card-icon" aria-hidden="true">
                    <i className={`fa ${item.icon}`} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <Link className="ia-exec-btn small" href={enquiryHref}>
                    Enquire
                  </Link>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="ia-exec-approach">
        <div className="ia-exec-container">
          <Reveal className="ia-exec-head">
            <p className="ia-exec-eyebrow">How it works</p>
            <h2>Built for leaders with limited time</h2>
            <p>
              Every programme is scoped with you first, so the time your leaders give is spent on
              the decisions that matter.
            </p>
          </Reveal>
          <ul className="ia-exec-photo-cards">
            {approach.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 80}>
                <article
                  className="ia-exec-photo-card"
                  style={{ backgroundImage: `url(${item.photo})` }}
                >
                  <div className="ia-exec-photo-card-copy">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="ia-exec-audience">
        <div className="ia-exec-container">
          <Reveal className="ia-exec-head is-light">
            <p className="ia-exec-eyebrow is-light">Who it is for</p>
            <h2>Learning for the people accountable for outcomes</h2>
          </Reveal>
          <ul className="ia-exec-audience-grid">
            {audiences.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 80}>
                <article>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="ia-exec-contact-wrap">
        <Reveal className="ia-exec-contact">
          <div className="ia-exec-contact-copy">
            <p className="ia-exec-eyebrow is-light">Contact us</p>
            <h2>Request an executive programme</h2>
            <p>
              Tell us who the programme is for and the decision it should help with. We will reply
              with a proposal, including dates and fees once they are confirmed for your cohort.
            </p>
            <p>
              Or email us directly at{" "}
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </p>
          </div>
          <div className="ia-exec-contact-card">
            <h3>Start your enquiry</h3>
            <ul>
              <li>
                <span>Phone</span>
                <a href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`}>{contactInfo.phone}</a>
              </li>
              <li>
                <span>Email</span>
                <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              </li>
              <li>
                <span>Office</span>
                <em>{contactInfo.address}</em>
              </li>
              <li>
                <span>Hours</span>
                <em>Monday–Friday, 08:00–17:00</em>
              </li>
            </ul>
            <Link className="ia-exec-btn" href={enquiryHref}>
              Open the enquiry form
            </Link>
          </div>
        </Reveal>
      </section>

      <InstituteFooter />
    </div>
  );
}
