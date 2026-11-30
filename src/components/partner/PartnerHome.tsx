"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { OfferArt } from "@/components/partner/OfferArt";
import { academyProgrammes } from "@/lib/academy-programmes";

const tabs = [
  {
    id: "programme",
    label: "Start a programme",
    title: "Learn software and AI in one catalogue",
    text: "Take a published programme from the first reading through a cohort. Software development is taught here. It is not a separate service.",
    best: ["A first coding cohort", "Full-stack and APIs", "AI with a written boundary", "Cloud and testing"],
    href: "/learners",
    cta: "Open the academy",
    scene: "programme",
  },
  {
    id: "advise",
    label: "Advise first",
    title: "Make the next technology decision clearer",
    text: "Consulting is for the decision before a build or a cohort: architecture, delivery, data, and how a team should adopt a tool.",
    best: ["Architecture", "Delivery improvement", "Data and AI use", "A written way forward"],
    href: "/consulting",
    cta: "See consulting",
    scene: "advise",
  },
  {
    id: "team",
    label: "Train a team",
    title: "Run a cohort for a named group",
    text: "An organisation can ask for one published programme, or a pathway built from the same catalogue, with dates confirmed in writing.",
    best: ["A named group", "A published programme", "Dates in writing", "A provider certificate"],
    href: "/corporate-training",
    cta: "Training for organisations",
    scene: "team",
  },
] as const;

const specialties = [
  {
    title: "AI and machine learning",
    text: "Frame a problem, use generative tools, and design a supervised agent. Each programme says what is assessed.",
    pills: [
      { label: "Machine learning", href: "/training/ai-and-machine-learning" },
      { label: "Generative AI", href: "/training/generative-ai" },
      { label: "Agentic AI", href: "/training/agentic-ai" },
    ],
    image: "/institute/specialty-ai.jpg",
  },
  {
    title: "Software development",
    text: "The same academy, from a first coding cohort through interfaces, APIs, and a slice a team can review.",
    pills: [
      { label: "Foundations", href: "/training/software-foundations" },
      { label: "Full-stack", href: "/training/full-stack-development" },
      { label: "APIs", href: "/training/backend-and-api-development" },
    ],
    image: "/institute/specialty-software.jpg",
  },
  {
    title: "Cloud and delivery",
    text: "Place a small application in a hosted environment and describe how it is released.",
    pills: [{ label: "Cloud and DevOps", href: "/training/cloud-and-devops" }],
    image: "/institute/specialty-cloud.jpg",
  },
  {
    title: "Software testing",
    text: "Plan a test cycle, run it, and write the report a team can read.",
    pills: [{ label: "Testing", href: "/training/software-testing" }],
    image: "/institute/specialty-testing.jpg",
  },
] as const;

const tiles = [
  { name: "TypeScript", mark: "TS", left: "74%", top: "34%" },
  { name: "React", mark: "Re", left: "48%", top: "18%" },
  { name: "Python", mark: "Py", left: "22%", top: "30%" },
  { name: "SQL", mark: "SQL", left: "12%", top: "58%" },
  { name: "Git", mark: "Git", left: "33%", top: "68%" },
  { name: "APIs", mark: "API", left: "56%", top: "62%" },
  { name: "Cloud", mark: "Cl", left: "70%", top: "72%" },
  { name: "Testing", mark: "QA", left: "86%", top: "50%" },
  { name: "Next.js", mark: "Nx", left: "62%", top: "40%" },
];

const marks = [
  {
    title: "Provider certificate",
    text: "Issued by IntelliAfrica when the published requirements are met.",
    icon: "certificate",
  },
  {
    title: "Not a QCTO award",
    text: "None of the current programmes is a QCTO-accredited occupational qualification.",
    icon: "plain",
  },
  {
    title: "Cohort based",
    text: "Instructor-led or blended. A place is confirmed when the team replies.",
    icon: "cohort",
  },
] as const;

function MarkIcon({ kind }: { kind: (typeof marks)[number]["icon"] }) {
  if (kind === "certificate") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="8" y="6" width="32" height="28" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M14 14h20M14 20h14M14 26h10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="24" cy="36" r="7" fill="#0d8f84" />
        <path d="M21 36l2 2 4-4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "plain") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="9" y="8" width="30" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M16 18h16M16 24h12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="32" cy="32" r="8" fill="#071525" stroke="#e3a23a" strokeWidth="2" />
        <path d="M28 28l8 8M36 28l-8 8" fill="none" stroke="#e3a23a" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="18" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="30" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8 34c1.5-6 5-9 10-9s8.5 3 10 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 25c5 0 8.5 3 10 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <rect x="18" y="36" width="12" height="4" rx="1" fill="#0d8f84" />
    </svg>
  );
}

function Count({ value }: { value: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let frame = 0;
    const total = 40;
    const id = window.setInterval(() => {
      frame += 1;
      setN(Math.round((value * frame) / total));
      if (frame >= total) window.clearInterval(id);
    }, 24);
    return () => window.clearInterval(id);
  }, [value]);
  return <>{n}</>;
}

export function PartnerHome() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("programme");
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hot, setHot] = useState<string | null>("React");
  const active = tabs.find((item) => item.id === tab) ?? tabs[0];
  const count = academyProgrammes.length;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setSlide((current) => (current + 1) % count);
    }, 5200);
    return () => window.clearInterval(id);
  }, [paused, count]);

  return (
    <div className="ia-home sv-home">
      <section className="sv-hero">
        <div className="sv-stars" aria-hidden="true" />
        <div className="sv-stars sv-stars-far" aria-hidden="true" />
        <div className="sv-mark" aria-hidden="true">
          <span className="sv-ring" />
          <span className="sv-ring sv-ring-2" />
          <img className="sv-figure-logo" src="/institute/logo-glow.png" alt="" />
          <span className="sv-chip sv-chip-code">{"</>"}</span>
          <span className="sv-chip sv-chip-cloud">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 18h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.5A3.5 3.5 0 0 0 7 18z" />
            </svg>
          </span>
          <span className="sv-chip sv-chip-cpu">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="7" y="7" width="10" height="10" rx="2" />
              <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
            </svg>
          </span>
        </div>
        <img className="sv-figure-person" src="/institute/hero-learner.png" alt="" />
        <div className="px-wrap sv-hero-bottom">
          <div className="sv-hero-grid">
            <div>
              <p className="sv-kicker">Academy and consulting</p>
              <h1>
                <span>Programmes that move</span>
                <span>a roadmap forward.</span>
              </h1>
            </div>
            <div className="sv-hero-copy">
              <p>
                IntelliAfrica trains people in software and AI, and advises organisations when the next step is a decision rather than a cohort.
              </p>
              <Link className="sv-cta" href="/contact">
                Talk to the team
              </Link>
            </div>
          </div>
          <div className="sv-trust">
            <p>Shaped for teams in</p>
            <ul>
              <li>Government</li>
              <li>Education</li>
              <li>Mining</li>
              <li>Agriculture</li>
              <li>Utilities</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sv-next" aria-labelledby="next-title">
        <div className="px-wrap">
          <div className="sv-next-intro">
            <p className="sv-kicker sv-center">How we help</p>
            <h2 id="next-title">
              <span>Academy, consulting,</span>
              <span>or a closed cohort</span>
            </h2>
            <p className="sv-lead">
              A published programme, advice on a technology decision, or training for a named group. Three defined
              routes. One catalogue.
            </p>
          </div>
          <div className="sv-tabs" role="tablist">
            {tabs.map((item) => (
              <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} onClick={() => setTab(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="sv-panel" key={active.id}>
            <div>
              <h3>{active.title}</h3>
              <p>{active.text}</p>
              <p className="sv-best">Best for</p>
              <ul>
                {active.best.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link href={active.href}>
                {active.cta} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="sv-photo">
              <OfferArt scene={active.scene} />
            </div>
          </div>
        </div>
      </section>

      <section className="sv-spec" aria-labelledby="spec-title">
        <div className="px-wrap">
          <p className="sv-kicker sv-center">What the academy covers</p>
          <h2 id="spec-title">Our specialties.</h2>
          <div className="sv-spec-box">
            {specialties.map((item) => (
              <article key={item.title}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <ul>
                    {item.pills.map((pill) => (
                      <li key={pill.href}>
                        <Link href={pill.href}>{pill.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="sv-gem">
                  <img src={item.image} alt="" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sv-stack" aria-labelledby="stack-title">
        <div className="px-wrap">
          <p className="sv-kicker sv-center">Tools the programmes use</p>
          <h2 id="stack-title">A working stack.</h2>
          <p>Names of tools practised in the catalogue. They are not partnership marks.</p>
          <div className="sv-sky">
            <svg viewBox="0 0 1200 280" aria-hidden="true">
              <path d="M40,40 Q600,210 1160,40" fill="none" stroke="rgba(255,255,255,0.28)" strokeDasharray="2 8" />
            </svg>
            {tiles.map((tile) => (
              <button
                key={tile.name}
                type="button"
                className={hot === tile.name ? "is-hot" : ""}
                style={{ left: tile.left, top: tile.top }}
                onMouseEnter={() => setHot(tile.name)}
                onFocus={() => setHot(tile.name)}
              >
                <span>{tile.mark}</span>
                <em>{tile.name}</em>
              </button>
            ))}
          </div>
          <Link href="/training">See the programmes →</Link>
        </div>
      </section>

      <section
        className="sv-work"
        aria-labelledby="work-title"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="px-wrap sv-work-head">
          <p className="sv-kicker sv-center">The catalogue</p>
          <h2 id="work-title">Programmes you can open.</h2>
          <Link className="sv-outline" href="/learners">
            See all programmes <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="sv-slider">
          <button type="button" aria-label="Previous programme" onClick={() => setSlide((current) => (current - 1 + count) % count)}>
            ←
          </button>
          <div className="sv-slider-view">
            <div className="sv-slider-track" style={{ transform: `translateX(calc(11% - ${slide} * 78%))` }}>
              {academyProgrammes.map((item, index) => (
                <article key={item.slug} className={index === slide ? "is-on" : ""}>
                  <div className="sv-photo">
                    <OfferArt scene={item.slug} />
                  </div>
                  <div>
                    <p>{item.domain}</p>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <ul>
                      <li>{item.duration}</li>
                      <li>{item.format}</li>
                      <li>{item.level}</li>
                    </ul>
                    <Link href={`/training/${item.slug}`}>
                      Open programme <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <button type="button" aria-label="Next programme" onClick={() => setSlide((current) => (current + 1) % count)}>
            →
          </button>
        </div>
      </section>

      <section className="sv-numbers" aria-label="Catalogue facts">
        <div className="px-wrap">
          <p className="sv-kicker sv-center">From the catalogue</p>
          <h2>Figures we can stand behind.</h2>
          <div>
            <p>
              <strong>
                <Count value={academyProgrammes.length} />
              </strong>
              <span>Programmes you can open</span>
            </p>
            <p>
              <strong>
                <Count value={4} />
              </strong>
              <span>Skill areas</span>
            </p>
            <p>
              <strong>
                <Count value={1} />
              </strong>
              <span>Provider certificate, not a QCTO award</span>
            </p>
          </div>
        </div>
      </section>

      <section className="sv-marks" aria-labelledby="marks-title">
        <div className="px-wrap">
          <p className="sv-kicker sv-center">What completion means</p>
          <h2 id="marks-title">What an IntelliAfrica certificate is — and is not</h2>
          <div>
            {marks.map((mark) => (
              <article key={mark.title}>
                <span className="sv-mark-icon" aria-hidden="true">
                  <MarkIcon kind={mark.icon} />
                </span>
                <h3>{mark.title}</h3>
                <p>{mark.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sv-close">
        <div className="px-wrap">
          <h2>Talk about a programme or a decision.</h2>
          <Link className="sv-cta" href="/contact">
            Contact the team
          </Link>
        </div>
      </section>

      <InstituteFooter />
    </div>
  );
}
