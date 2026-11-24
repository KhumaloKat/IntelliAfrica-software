"use client";

import Link from "next/link";
import { academies as catalogueAcademies, programmes } from "@/lib/institute-catalogue";
import { consultingHighlights, pathways, pathwaySteps } from "@/lib/institute";
import { PathwaySwitch } from "@/components/institute/PathwaySwitch";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { Reveal } from "@/components/ui/Reveal";
import "@/styles/institute-home.css";

const helpCards = [
  {
    icon: "fa-search",
    title: "Evaluation and selection",
    text: "Compare options against the outcome you need before a tool or vendor becomes the strategy.",
    href: "/consulting",
  },
  {
    icon: "fa-cogs",
    title: "Implementation support",
    text: "Practical help to stand up delivery, governance and reporting once a decision is made.",
    href: "/consulting",
  },
  {
    icon: "fa-refresh",
    title: "Recovery and review",
    text: "Stabilise a programme that has drifted and put clear ownership back in place.",
    href: "/consulting",
  },
  {
    icon: "fa-plug",
    title: "Customisation and integration",
    text: "Shape training and advisory work around your systems, roles and operating model.",
    href: "/consulting",
  },
  {
    icon: "fa-magic",
    title: "Artificial intelligence",
    text: "Build management capability for AI projects, governance and responsible use.",
    href: "/training",
  },
  {
    icon: "fa-bar-chart",
    title: "Reporting and analytics",
    text: "Develop the skills to prepare, analyse and present data that supports decisions.",
    href: "/training/sas-analytics",
  },
  {
    icon: "fa-users",
    title: "Team adoption",
    text: "Equip a cohort with a shared language and practice across projects, governance or AI.",
    href: "/corporate-training",
  },
  {
    icon: "fa-headphones",
    title: "Learning support",
    text: "Find confirmed dates, enrolment routes and the next step for a listed programme.",
    href: "/schedule",
  },
  {
    icon: "fa-briefcase",
    title: "Executive briefing",
    text: "Short sessions for boards, directors and sponsors who need clarity on digital decisions.",
    href: "/executive-education",
  },
];

const stripAreas = [
  { icon: "fa-lightbulb-o", label: "AI management", href: "/training/ai-business-and-project-management" },
  { icon: "fa-tasks", label: "Projects", href: "/training/project-programme-and-portfolio-management" },
  { icon: "fa-refresh", label: "Agile delivery", href: "/training/agile-scrum-and-software-delivery" },
  { icon: "fa-shield", label: "ICT governance", href: "/training/ict-governance-and-service-management" },
  { icon: "fa-bar-chart", label: "Analytics", href: "/training/sas-analytics" },
];

const sectorCards = [
  { icon: "fa-university", title: "Public sector" },
  { icon: "fa-graduation-cap", title: "Universities" },
  { icon: "fa-bank", title: "Financial services" },
  { icon: "fa-medkit", title: "Healthcare" },
  { icon: "fa-bolt", title: "Utilities" },
  { icon: "fa-briefcase", title: "Professional services" },
  { icon: "fa-shopping-bag", title: "Retail and SMEs" },
  { icon: "fa-building", title: "Enterprise teams" },
];

const industryBands = [
  {
    title: "Public sector and regulated organisations",
    text: "Training and advisory for departments and institutions that need clearer project control, ICT governance and responsible use of AI. These notes describe the kind of work. Client names appear only when a reference is approved.",
    image: "/institute/home-sectors.jpg",
    alt: "Professionals reviewing sector work together",
    href: "/industries",
  },
  {
    title: "Enterprise teams and professional services",
    text: "Corporate cohorts, practice development and delivery support for banks, utilities, consultancies and growing firms modernising technology, reporting and management capability.",
    image: "/institute/consulting-workshop.jpg",
    alt: "Team in a workshop reviewing a programme plan",
    href: "/corporate-training",
  },
];

export function InstituteHome() {
  const figures = [
    { value: String(catalogueAcademies.length), label: "academies" },
    { value: String(programmes.length), label: "listed programmes" },
    { value: String(consultingHighlights.length), label: "consulting themes" },
    { value: String(sectorCards.length), label: "sectors we describe" },
  ];

  return (
    <div className="ia-public">
      <section className="ia-home-hero">
        <div className="ia-home-stage">
          <div className="ia-home-copy">
            <Reveal delay={80}>
              <h1>
                <span className="ia-home-gold">Learn.</span>
                Lead, govern and transform.
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p>
                Professional training and advisory for AI, projects, governance and analytics.
                Dates, fees and partnerships are published only when they are confirmed.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <Link className="ia-btn ia-motion-btn" href="/contact">
                <span className="ia-motion-btn-icon" aria-hidden="true">
                  <i className="fa fa-arrow-right" />
                </span>
                <span className="ia-motion-btn-label">Talk to us</span>
              </Link>
            </Reveal>
          </div>
          <Reveal from="right" delay={160} className="ia-home-photo-wrap">
            <img
              className="ia-home-photo"
              src="/institute/home-hero.jpg"
              alt="Two professionals reviewing work on a tablet"
            />
          </Reveal>
        </div>
      </section>

      <section className="ia-home-strip">
        <div className="ia-home-strip-inner">
          <Reveal from="left">
            <h2>Training across the disciplines that run modern organisations</h2>
          </Reveal>
          <ul>
            {stripAreas.map((area, index) => (
              <li key={area.label}>
                <Reveal delay={index * 70} from="up">
                  <Link href={area.href}>
                    <i className={`fa ${area.icon}`} aria-hidden="true" />
                    {area.label}
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ia-figures ia-home-figures">
        <div className="ia-home-figures-card">
          <Reveal>
            <h2>What the catalogue contains</h2>
          </Reveal>
          <ul>
            {figures.map((item, index) => (
              <li key={item.label}>
                <Reveal delay={index * 90}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ia-help">
        <svg className="ia-help-shape" viewBox="0 0 1440 720" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="iaHelpBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="42%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <rect width="1440" height="720" fill="url(#iaHelpBlue)" />
          <path
            className="ia-help-sheen"
            fill="rgba(255,255,255,0.14)"
            d="M700 -40H980L760 760H480Z"
          />
          <path
            className="ia-help-edge"
            fill="#fff"
            d="M0 0H340C470 80 410 340 500 720H0Z"
          />
        </svg>
        <Reveal from="left" className="ia-help-copy">
          <h2>How can we help?</h2>
          <p>
            Choose a professional pathway, a team programme, advisory work, or a session for
            directors. Each one starts from the outcome you need to show.
          </p>
          <Link href="/training">Browse the catalogue</Link>
        </Reveal>
        <div className="ia-help-cards">
          {helpCards.map((card, index) => (
            <Reveal key={card.title} delay={Math.min(index, 8) * 70}>
              <article className="ia-help-card">
                <span className="ia-help-card-icon" aria-hidden="true">
                  <i className={`fa ${card.icon}`} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <Link href={card.href}>Learn more</Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="ia-industries" aria-label="Industries we work with">
        {industryBands.map((band, index) => {
          const alt = index % 2 === 1;
          return (
            <article key={band.title} className={alt ? "ia-industry-band is-alt" : "ia-industry-band"}>
              <div className="ia-industry-inner">
                <Reveal from={alt ? "right" : "left"} delay={60}>
                  <img src={band.image} alt={band.alt} />
                </Reveal>
                <Reveal from={alt ? "left" : "right"} delay={140} className="ia-industry-copy">
                  <h2>{band.title}</h2>
                  <p>{band.text}</p>
                  <Link className="ia-industry-more ia-motion-btn" href={band.href}>
                    <span className="ia-motion-btn-icon" aria-hidden="true">
                      <i className="fa fa-arrow-right" />
                    </span>
                    <span className="ia-motion-btn-label">Read more</span>
                  </Link>
                </Reveal>
              </div>
            </article>
          );
        })}
      </section>

      <section className="ia-catalog">
        <div className="container">
          <Reveal>
            <h2>Learning pathways</h2>
          </Reveal>
          <PathwaySwitch />
        </div>
      </section>

      <section className="ia-roadmap">
        <div className="container">
          <Reveal>
            <h2>How each pathway progresses</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="ia-roadmap-intro">
              These sequences describe how programmes fit together. A course is listed publicly only
              after its syllabus and award status are confirmed.
            </p>
          </Reveal>
          <ol className="ia-roadmap-list">
            {pathways.map((path, index) => {
              const steps = pathwaySteps(path.sequence);
              return (
                <Reveal
                  key={path.slug}
                  as="li"
                  id={`path-${path.slug}`}
                  className={`ia-route is-${path.group}`}
                  delay={Math.min(index, 6) * 80}
                >
                  <div className="ia-route-head">
                    <span className="ia-path-icon" aria-hidden="true">
                      <i className={`fa ${path.icon}`} />
                    </span>
                    <div>
                      <h3>{path.name}</h3>
                      <small>{steps.length} stages</small>
                    </div>
                  </div>
                  <ol className="ia-route-steps" aria-label={`${path.name} stages`}>
                    {steps.map((step, stepIndex) => {
                      const last = stepIndex === steps.length - 1;
                      return (
                        <li key={step} className={last ? "is-goal" : undefined}>
                          <span className="ia-route-node" aria-hidden="true">
                            {last ? <i className="fa fa-flag-checkered" /> : stepIndex + 1}
                          </span>
                          <span className="ia-route-label">
                            {step}
                            {last ? <em>Goal</em> : null}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="ia-stage">
        <div className="container ia-stage-hero ia-stage-close">
          <Reveal from="left" className="ia-stage-panel">
            <h2>Build the capabilities your organisation needs next.</h2>
            <p>
              Tell us whether you are training a professional, equipping a team or transforming an
              enterprise programme.
            </p>
            <Link className="ia-btn ia-motion-btn" href="/contact">
              <span className="ia-motion-btn-icon" aria-hidden="true">
                <i className="fa fa-arrow-right" />
              </span>
              <span className="ia-motion-btn-label">Talk to us</span>
            </Link>
          </Reveal>
          <Reveal from="right" className="ia-stage-media">
            <img
              className="ia-stage-photo"
              src="/institute/home-close.jpg"
              alt="Colleagues leaving a training session"
            />
          </Reveal>
        </div>
      </section>
      <InstituteFooter />
    </div>
  );
}
