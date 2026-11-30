import Link from "next/link";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { ProgrammeCard } from "@/components/partner/ProgrammeCard";
import { academyProgrammes, type AcademyProgramme } from "@/lib/academy-programmes";

const steps = [
  {
    n: "01",
    title: "Choose",
    text: "Pick a programme that matches the work you want to learn. Each page lists the time, the level, and what is assessed.",
    image: "/institute/step-choose.jpg",
  },
  {
    n: "02",
    title: "Practise",
    text: "Work through the modules with a facilitator. The checks are published, and the work stays as evidence of practice.",
    image: "/institute/step-practise.jpg",
  },
  {
    n: "03",
    title: "Continue",
    text: "Ask about the next cohort. A place is confirmed when the team replies. Completion earns an IntelliAfrica certificate, not a QCTO award.",
    image: "/institute/step-continue.jpg",
  },
];

function domains(list: AcademyProgramme[]) {
  return [...new Set(list.map((item) => item.domain))];
}

function PathBlock({
  id,
  eyebrow,
  title,
  text,
  tone,
  programmes,
}: {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  tone: "mint" | "navy";
  programmes: AcademyProgramme[];
}) {
  return (
    <section className="ln-path" id={id} aria-labelledby={`${id}-title`}>
      <div className={`ln-path-hero ln-path-${tone}`}>
        <div>
          <p className="ln-kicker">{eyebrow}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{text}</p>
          <a className="px-btn" href={`#${id}-courses`}>
            See these programmes
          </a>
        </div>
        <div className="ln-chips" aria-label="Programmes in this path">
          {programmes.map((programme) => (
            <Link key={programme.slug} href={`/training/${programme.slug}`}>
              {programme.title}
            </Link>
          ))}
        </div>
      </div>
      <div className="ln-courses ln-course-grid" id={`${id}-courses`}>
        {programmes.map((programme) => (
          <ProgrammeCard key={programme.slug} programme={programme} />
        ))}
      </div>
    </section>
  );
}

export function LearnerLanding() {
  const areaCount = domains(academyProgrammes).length;

  return (
    <div className="ln-page">
      <section className="ln-hero">
        <div className="px-wrap ln-hero-grid">
          <div>
            <h1>
              The academy is where <span>software development</span> is taught
            </h1>
            <p className="ln-lead">
              Software, AI, cloud and testing are one catalogue. Read a programme, then ask about a place on the next cohort.
            </p>
            <div className="ln-actions">
              <a className="px-btn" href="#paths">
                See programmes
              </a>
              <a className="px-btn ln-btn-navy" href="#steps">
                How a programme runs
              </a>
            </div>
          </div>
          <img src="/institute/academy-hero.jpg" alt="" />
        </div>
      </section>

      <section className="ln-proof" aria-label="What this catalogue contains">
        <div className="px-wrap ln-proof-grid">
          <div>
            <strong>{academyProgrammes.length}</strong>
            <span>Programmes you can open</span>
          </div>
          <div>
            <strong>{areaCount}</strong>
            <span>Skill areas</span>
          </div>
          <div>
            <strong>Cohort</strong>
            <span>Instructor-led or blended</span>
          </div>
          <div>
            <strong>Ours</strong>
            <span>Provider certificate on completion</span>
          </div>
        </div>
      </section>

      <section className="ln-steps" id="steps" aria-labelledby="steps-title">
        <div className="px-wrap">
          <p className="ln-kicker">From first look to a cohort</p>
          <h2 id="steps-title">Three steps into a programme</h2>
          <p className="ln-lead">Read the offer, practise against a checklist, then ask if a cohort has room.</p>
          <ol className="pic-steps">
            {steps.map((step) => (
              <li key={step.title}>
                <img src={step.image} alt="" />
                <div>
                  <span>{step.n}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div id="paths">
        <PathBlock
          id="academy"
          eyebrow="Academy"
          title="Software development and AI, together"
          text="Every programme below is part of the academy. There is no separate software-development service beside this list."
          tone="mint"
          programmes={academyProgrammes}
        />
      </div>

      <section className="ln-close">
        <div className="px-wrap">
          <h2>Ask about a place</h2>
          <p>Tell us which programme you read. Fees and dates are confirmed in the reply, not on this page.</p>
          <Link className="px-btn" href="/contact?type=GENERAL&from=/learners">
            Contact the team
          </Link>
        </div>
      </section>
      <InstituteFooter />
    </div>
  );
}
