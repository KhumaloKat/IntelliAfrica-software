import type { Metadata } from "next";
import Link from "next/link";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { PartnerEnquiryForm } from "@/components/partner/PartnerEnquiryForm";

export const metadata: Metadata = {
  title: "Training for organisations",
  description:
    "Closed cohorts for teams. IntelliAfrica designs a pathway from published programmes, delivers it to your group, and reviews the evidence that cohort produced.",
  alternates: { canonical: "/corporate-training" },
};

const cohortTypes = [
  {
    image: "/institute/org-role.jpg",
    title: "Role cohort",
    text: "One role learns the same programme together, for example developers, testers or analysts.",
  },
  {
    image: "/institute/offer-cohort.jpg",
    title: "Delivery team",
    text: "A mixed product team shares one pathway so design, build and test use the same language.",
  },
  {
    image: "/institute/offer-team.jpg",
    title: "New practice",
    text: "A group starting software, cloud or AI work begins from a published foundation programme.",
  },
  {
    image: "/institute/org-sponsor.jpg",
    title: "Sponsor briefing",
    text: "A short session for managers who need to sponsor a programme. It is not a full qualification.",
  },
];

const steps = [
  {
    image: "/institute/corporate-hero.jpg",
    title: "Understand",
    text: "Clarify the team, the work they do, and the capability the cohort needs to show.",
  },
  {
    image: "/institute/step-choose.jpg",
    title: "Design",
    text: "Choose programmes, format and duration from the published catalogue. Nothing is added that a programme page does not already state.",
  },
  {
    image: "/institute/offer-cohort.jpg",
    title: "Deliver",
    text: "Run the closed cohort in the classroom, online, or as a blend agreed for that group.",
  },
  {
    image: "/institute/step-continue.jpg",
    title: "Review",
    text: "Look at the evidence the cohort produced and agree what, if anything, comes next.",
  },
];

const pathways = [
  {
    image: "/institute/org-path-software.jpg",
    title: "Software delivery",
    text: "A sample sequence for a team that will build and test a small product.",
    programmes: [
      ["Software foundations", "/training/software-foundations"],
      ["Full-stack development", "/training/full-stack-development"],
      ["Software testing", "/training/software-testing"],
    ],
  },
  {
    image: "/institute/org-path-ai.jpg",
    title: "Applied AI",
    text: "A sample sequence for people who will use generative tools with a person still accountable for the result.",
    programmes: [
      ["Generative AI", "/training/generative-ai"],
      ["Agentic AI", "/training/agentic-ai"],
    ],
  },
  {
    image: "/institute/org-path-cloud.jpg",
    title: "Platforms",
    text: "A sample sequence for people who will build services and run them in a hosted environment.",
    programmes: [
      ["Backend and API development", "/training/backend-and-api-development"],
      ["Cloud and DevOps", "/training/cloud-and-devops"],
    ],
  },
] as const;

const sampleOutcomes = [
  ["Learners in the sample", "18"],
  ["Completed the applied task", "14"],
  ["Programmes in the pathway", "3"],
];

export default function CorporateTrainingPage() {
  return (
    <>
      <article className="px-page">
        <section className="px-page-hero cs-hero">
          <div className="px-wrap cs-hero-grid">
            <div>
              <p className="px-kicker">Organisations</p>
              <h1>
                <span>Train a cohort around the</span>
                <span>
                  <em>work your team already does.</em>
                </span>
              </h1>
              <p className="px-lead">
                Closed programmes for a team, drawn from the published academy catalogue. Dates, fees and the award are
                confirmed in writing before the cohort starts.
              </p>
              <div className="px-actions">
                <Link className="px-btn" href="#enquire">
                  Request a cohort <span aria-hidden="true">→</span>
                </Link>
                <Link className="px-btn px-btn-ghost" href="/training">
                  View programmes
                </Link>
              </div>
            </div>
            <img src="/institute/corporate-hero.jpg" alt="" />
          </div>
        </section>

        <section className="px-section" aria-labelledby="cohort-types-heading">
          <div className="px-wrap">
            <p className="px-kicker">Cohorts</p>
            <h2 id="cohort-types-heading">Ways a team can learn together</h2>
            <div className="px-service-grid px-grid-2 cs-cards">
              {cohortTypes.map((item) => (
                <article key={item.title} className="px-service">
                  <img src={item.image} alt="" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-section" aria-labelledby="delivery-heading">
          <div className="px-wrap">
            <p className="px-kicker">Delivery</p>
            <h2 id="delivery-heading">How a cohort is put together</h2>
            <ol className="pic-steps pic-steps-4">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <img src={step.image} alt="" />
                  <div>
                    <span>0{index + 1}</span>
                    <strong>{step.title}</strong>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-section" aria-labelledby="pathways-heading">
          <div className="px-wrap">
            <p className="px-kicker">Pathways</p>
            <h2 id="pathways-heading">Sample pathways</h2>
            <p className="px-note">
              These sequences show how published programmes can follow one another. A cohort can take one programme, or
              a shorter selection. They are not client case studies.
            </p>
            <div className="px-service-grid px-service-grid-3 cs-cards">
              {pathways.map((pathway) => (
                <article key={pathway.title} className="px-service">
                  <img src={pathway.image} alt="" />
                  <h3>{pathway.title}</h3>
                  <p>{pathway.text}</p>
                  <ol className="px-path">
                    {pathway.programmes.map(([title, href]) => (
                      <li key={href}>
                        <Link href={href}>{title}</Link>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-section" aria-labelledby="sample-heading">
          <div className="px-wrap">
            <aside className="px-sample" aria-labelledby="sample-heading">
              <p className="px-kicker">Sample preview</p>
              <h2 id="sample-heading">How a cohort summary could look</h2>
              <p>
                These figures are an illustration of a summary panel. They are not results from an IntelliAfrica client
                and they are not read from a live employer account.
              </p>
              <dl className="px-facts">
                {sampleOutcomes.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        <section className="px-enquire" id="enquire" aria-labelledby="cohort-enquire-heading">
          <div className="px-wrap px-split">
            <div>
              <p className="px-kicker">Next step</p>
              <h2 id="cohort-enquire-heading">Request a cohort</h2>
              <p>
                Tell us who the learners are and what the team needs to be able to do. We reply with a proposed pathway.
                Enrolment starts only after dates, fees and the award are confirmed.
              </p>
            </div>
            <PartnerEnquiryForm
              kind="CORPORATE"
              source="/corporate-training"
              title="Cohort enquiry"
              intro="Do not include confidential information about your staff or systems."
              serviceLabel="Cohort type"
              services={["Role cohort", "Delivery team", "New practice", "Sponsor briefing", "Not sure yet"]}
              extras={[
                { name: "learners", label: "Approximate group size", options: ["Not sure yet", "Up to 12", "13–25", "26 or more"] },
                { name: "modality", label: "Format", options: ["Not sure yet", "Classroom", "Virtual", "Blended"] },
              ]}
              messageLabel="What should this cohort be able to do afterwards?"
              submitLabel="Send enquiry"
              consent={
                <>
                  I consent to IntelliAfrica processing the personal information in this form to respond to this
                  enquiry, as described in the <Link href="/privacy">privacy notice</Link>. This is not consent to be
                  added to a marketing list.
                </>
              }
            />
          </div>
        </section>
      </article>
      <InstituteFooter />
    </>
  );
}
