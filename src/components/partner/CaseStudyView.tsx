import Link from "next/link";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { caseEvidence, caseOfferLabel, type CaseStudy } from "@/lib/case-studies";

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const blocks = [
    ["Challenge", study.challenge],
    ["Approach", study.approach],
    ["Solution", study.solution],
  ] as const;

  return (
    <>
      <article className="px-page">
        <section className="px-page-hero">
          <div className="px-wrap">
            <p className="px-kicker">
              <Link href="/case-studies">Case studies</Link>
            </p>
            <h1>{study.title}</h1>
            <p className="px-lead">{study.summary}</p>
            <ul className="px-meta">
              <li>Illustrative concept</li>
              <li>{caseOfferLabel(study.offer)}</li>
              <li>{study.industry}</li>
            </ul>
          </div>
        </section>

        {blocks.map(([title, text]) => (
          <section key={title} className="px-section" aria-labelledby={`${title.toLowerCase()}-heading`}>
            <div className="px-wrap">
              <h2 id={`${title.toLowerCase()}-heading`}>{title}</h2>
              <p className="px-note">{text}</p>
            </div>
          </section>
        ))}

        <section className="px-section" aria-labelledby="evidence-heading">
          <div className="px-wrap">
            <p className="px-kicker">Evidence</p>
            <h2 id="evidence-heading">What would be shown after approval</h2>
            <p className="px-note">
              These slots are empty on purpose. Screenshots, an overview, feedback and implementation notes are added
              only when a client approves publication.
            </p>
            <div className="px-service-grid px-grid-2">
              {caseEvidence().map((slot) => (
                <article key={slot.title} className="px-service px-evidence">
                  <h3>{slot.title}</h3>
                  <p>{slot.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-section" aria-labelledby="skills-heading">
          <div className="px-wrap">
            <p className="px-kicker">Team skills transfer</p>
            <h2 id="skills-heading">What a team would practise</h2>
            <p className="px-note">This is the intended transfer in the concept. It is not a result from a completed engagement.</p>
            <ul className="px-check-list">
              {study.skills.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </article>
      <InstituteFooter />
    </>
  );
}
