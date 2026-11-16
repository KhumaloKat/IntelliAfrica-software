"use client";

import Link from "next/link";
import { useState } from "react";
import { corporateProgrammes } from "@/lib/institute";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { Reveal } from "@/components/ui/Reveal";
import "@/styles/institute-corporate.css";

const orbitPhotos = [
  { src: "/institute/home-hero.jpg", alt: "Professionals reviewing work together" },
  { src: "/institute/hero-consultant.jpg", alt: "Advisor working at a laptop" },
  { src: "/institute/team-session.jpg", alt: "Team reviewing a plan" },
  { src: "/institute/consulting-workshop.jpg", alt: "Workshop discussion" },
  { src: "/institute/home-training.jpg", alt: "Training classroom session" },
  { src: "/institute/about-institute.jpg", alt: "Professional in a meeting room" },
  { src: "/institute/home-close.jpg", alt: "Colleagues after a session" },
  { src: "/institute/home-sectors.jpg", alt: "Sector professionals outdoors" },
  { src: "/institute/corporate-panel.jpg", alt: "Team collaborating at a table" },
  { src: "/institute/hero-advisor.jpg", alt: "Advisor reviewing a tablet" },
];

const faqs = [
  {
    q: "What is IntelliAfrica corporate training?",
    a: "Private and team programmes drawn from the catalogue—AI management, projects, agile delivery, ICT governance, analytics and related academies—designed around the outcome your organisation needs to show.",
  },
  {
    q: "Who is corporate training for?",
    a: "Corporate cohorts, public-sector teams, professional services firms and institutions that need shared capability across roles—not only open individual enrolments.",
  },
  {
    q: "How does a corporate programme start?",
    a: "We begin with the outcome, audience and constraints. From there we propose academies or pathways, delivery mode, and a quote. Dates and fees are confirmed only for that cohort.",
  },
  {
    q: "Can we mix classroom, virtual and blended delivery?",
    a: "Yes. The mode is agreed per programme. Facilitator-led virtual, blended and in-person options are available when the cohort plan is confirmed.",
  },
  {
    q: "Do corporate courses award an external certificate?",
    a: "Only when a course page states that clearly. Many programmes are independent exam preparation or issue an IntelliAfrica completion record. Attendance alone does not award an external credential.",
  },
  {
    q: "How do pathways relate to corporate cohorts?",
    a: "Pathways describe how programmes fit together. A corporate cohort can follow one pathway, combine selected courses, or focus on a single academy for a role group.",
  },
  {
    q: "Can training be combined with consulting?",
    a: "Yes. Many organisations pair a cohort with advisory work on delivery governance, AI risk or programme design. Use the Consulting enquiry type when that is the primary need.",
  },
  {
    q: "Where do I request a proposal?",
    a: "Use Contact with the Corporate enquiry type. Include the outcome, audience size and preferred timing so we can respond with a clear proposal.",
  },
];

export function CorporateLanding() {
  const [openFaq, setOpenFaq] = useState(0);
  const featured = corporateProgrammes.slice(0, 4);

  return (
    <div className="ia-public ia-corp">
      <section
        className="ia-corp-hero"
        style={{ backgroundImage: "url(/institute/corporate-hero.jpg?v=3)" }}
      >
        <div className="ia-corp-hero-veil" aria-hidden="true" />
        <div className="ia-corp-hero-inner">
          <p className="ia-corp-logo-mark">
            IntelliAfrica <span>Corporate</span>
          </p>
          <h1 className="ia-corp-hero-in">Building capable teams for modern organisations</h1>
          <p className="ia-corp-hero-in is-d2">
            Corporate programmes that connect learning needs to delivery, governance and
            measurable outcomes—without publishing unverified dates, fees or partnerships.
          </p>
          <Link
            className="ia-corp-cta ia-corp-hero-in is-d3"
            href="/contact?type=CORPORATE&from=/corporate-training"
          >
            <span className="ia-corp-cta-icon" aria-hidden="true">
              <i className="fa fa-arrow-right" />
            </span>
            Request a proposal
          </Link>
        </div>
      </section>

      <section className="ia-corp-band">
        <div className="ia-corp-band-inner">
          <Reveal from="left" className="ia-corp-visual">
            <svg className="ia-corp-arc" viewBox="0 0 420 420" aria-hidden="true">
              <circle cx="210" cy="210" r="188" />
              <circle className="ia-corp-node" cx="48" cy="160" r="6" />
              <circle className="ia-corp-node" cx="210" cy="22" r="5" />
              <circle className="ia-corp-node" cx="372" cy="250" r="6" />
            </svg>
            <div className="ia-corp-panel">
              <header>
                <strong>IntelliAfrica</strong>
                <span>Corporate catalogue</span>
              </header>
              <p className="ia-corp-panel-title">Find programmes that match your team outcome</p>
              <ul>
                {featured.map((item) => (
                  <li key={item.name}>
                    <strong>{item.name}</strong>
                    <small>{item.duration}</small>
                    <em>{item.outcome}</em>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal from="right" className="ia-corp-copy">
            <h2>Equip the teams that run the work</h2>
            <p>
              Match academies and pathways to the capability your organisation needs next—AI
              leadership, project delivery, ICT governance, agile practice or analytics. We design
              the cohort around your audience and constraints.
            </p>
            <Link className="ia-corp-cta dark" href="/contact?type=CORPORATE&from=/corporate-training">
              <span className="ia-corp-cta-icon" aria-hidden="true">
                <i className="fa fa-arrow-right" />
              </span>
              Request a proposal
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="ia-corp-band is-alt">
        <div className="ia-corp-band-inner">
          <Reveal from="left" className="ia-corp-copy">
            <h2>Access structured corporate academies</h2>
            <p>
              Showcase role-based routes across the catalogue. Join a closed cohort to align
              language, templates and governance practice—then prove what participants completed
              when the course page confirms that path.
            </p>
            <Link className="ia-corp-cta dark" href="/certifications">
              <span className="ia-corp-cta-icon" aria-hidden="true">
                <i className="fa fa-arrow-right" />
              </span>
              Browse programmes
            </Link>
          </Reveal>
          <Reveal from="right" className="ia-corp-visual is-right">
            <svg className="ia-corp-arc is-flip" viewBox="0 0 420 420" aria-hidden="true">
              <circle cx="210" cy="210" r="188" />
              <circle className="ia-corp-node" cx="370" cy="140" r="6" />
              <circle className="ia-corp-node" cx="210" cy="398" r="5" />
              <circle className="ia-corp-node" cx="52" cy="250" r="6" />
            </svg>
            <div className="ia-corp-panel is-stack">
              <header>
                <strong>IntelliAfrica</strong>
                <span>Cohort planner</span>
              </header>
              <p className="ia-corp-panel-title">Build a cohort from confirmed academies</p>
              <div className="ia-corp-chips">
                {corporateProgrammes.slice(0, 6).map((item) => (
                  <article key={item.name}>
                    <strong>{item.name}</strong>
                    <span>{item.duration}</span>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ia-corp-orbit">
        <div className="ia-corp-orbit-ring" aria-hidden="true" />
        {orbitPhotos.map((photo, index) => (
          <Reveal
            key={photo.src}
            from="fade"
            delay={index * 40}
            className={`ia-corp-orbit-shot is-${index + 1}`}
          >
            <img src={photo.src} alt={photo.alt} />
          </Reveal>
        ))}
        <Reveal className="ia-corp-orbit-copy">
          <h2>Plan your next cohort with us</h2>
          <p>
            Tell us the outcome, audience and timing. We respond with a clear proposal—programmes,
            delivery mode and fees only when they are confirmed for your organisation.
          </p>
          <Link className="ia-corp-cta dark" href="/contact?type=CORPORATE&from=/corporate-training">
            <span className="ia-corp-cta-icon" aria-hidden="true">
              <i className="fa fa-arrow-right" />
            </span>
            Request a proposal
          </Link>
        </Reveal>
      </section>

      <section className="ia-corp-faq">
        <div className="ia-corp-faq-inner">
          <Reveal>
            <h2>Frequently Asked Questions</h2>
          </Reveal>
          <ul className="ia-corp-faq-list">
            {faqs.map((item, index) => {
              const open = openFaq === index;
              return (
                <li key={item.q} className={open ? "is-open" : undefined}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : index)}
                  >
                    <span className="ia-corp-faq-num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="ia-corp-faq-q">{item.q}</span>
                    <i className={`fa fa-chevron-${open ? "up" : "down"}`} aria-hidden="true" />
                  </button>
                  {open ? <p>{item.a}</p> : null}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <InstituteFooter />
    </div>
  );
}
