import Link from "next/link";
import { academies, programmes } from "@/lib/institute-catalogue";
import { academyImage } from "@/lib/academy-images";
import { pathways } from "@/lib/institute";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import "@/styles/institute-training.css";

const featuredSlugs = [
  "ai-business-and-project-management",
  "project-programme-and-portfolio-management",
  "ai-law-ethics-and-governance",
  "ict-governance-and-service-management",
  "cybersecurity-and-digital-risk",
  "sas-analytics",
];

const reasons = [
  {
    title: "It fits working schedules",
    text: "Cohorts and corporate sessions are planned around busy professionals, teams and directors—not a fixed open calendar.",
  },
  {
    title: "It builds capability in stages",
    text: "Pathways move from foundations to applied work and exam preparation, so learners know what comes next.",
  },
  {
    title: "It stays close to practice",
    text: "Programmes focus on management decisions, delivery governance, AI risk and analytics work products you can take back to the job.",
  },
  {
    title: "It is clear about awards",
    text: "Each course states whether you receive a completion record, independent exam preparation or authorised training—once that status is confirmed.",
  },
  {
    title: "It covers the full stack of subjects",
    text: "Thirteen academies span AI management, projects, agile delivery, ICT governance, cyber risk, ERP and SAS analytics.",
  },
  {
    title: "It supports individuals and organisations",
    text: "The same catalogue underpins public courses, corporate programmes, consulting and executive briefings.",
  },
];

const proofSteps = [
  {
    title: "Choose a pathway",
    text: "Pick an academy or certification route that matches the outcome your role or team needs to show.",
  },
  {
    title: "Apply at work",
    text: "Use case studies, templates and management products during the programme so learning transfers to live work.",
  },
  {
    title: "Prove what you completed",
    text: "Request dates and fees, then keep a completion record or sit an external exam when the course page confirms that path.",
  },
];

const faqs = [
  {
    q: "What is IntelliAfrica training?",
    a: "IntelliAfrica is the Institute for AI, Business & Technology Management. The catalogue covers professional programmes across thirteen academies, with consulting and executive options for organisations.",
  },
  {
    q: "Do courses award an external certificate?",
    a: "Only when a course page states that clearly. Many programmes are independent exam preparation or issue an IntelliAfrica completion record. Attendance alone does not award an external credential.",
  },
  {
    q: "Where do I see dates and fees?",
    a: "Dates, fees and authorisation are published only after a cohort is confirmed. Use Contact to request a quote for a programme or a team.",
  },
  {
    q: "Can we train a whole team?",
    a: "Yes. Corporate training and consulting enquiries are handled on the Contact page with the Corporate or Consulting enquiry type.",
  },
  {
    q: "How do certifications relate to training?",
    a: "The Certifications page lists programmes and pathways with search and filters. Training introduces the academies and how learning fits together.",
  },
  {
    q: "Is SAS training a SAS partnership?",
    a: "No. SAS Analytics programmes are IntelliAfrica courses for analysts and managers. They do not award a SAS certification and do not imply a SAS partnership.",
  },
];

export function TrainingLanding() {
  const featured = featuredSlugs
    .map((slug) => academies.find((academy) => academy.slug === slug))
    .filter(Boolean);

  return (
    <div className="ia-public ia-train">
      <section
        className="ia-train-hero"
        style={{ backgroundImage: "url(/institute/training-hero-bg.jpg?v=2)" }}
      >
        <div className="ia-train-hero-inner">
          <div className="ia-train-hero-copy">
            <p className="ia-train-eyebrow">
              IntelliAfrica Training · {academies.length} academies · {programmes.length} programmes
            </p>
            <h1>Build the skills your next role already expects</h1>
            <p className="ia-train-lead">
              Professional training for AI management, projects, governance and analytics—one academy
              at a time.
            </p>
            <p className="ia-train-body">
              Between delivery cycles and board reporting, teams need practical capability—not a
              brochure of unverified claims. Browse the academies, follow a pathway, and request dates
              only when you are ready to run a cohort.
            </p>
            <div className="ia-train-actions">
              <Link className="ia-btn" href="/contact?from=/training">
                Talk to us
              </Link>
              <Link className="ia-btn ghost" href="/certifications">
                Explore programmes
              </Link>
            </div>
          </div>
          <div className="ia-train-hero-badge">
            <strong>{pathways.length} pathways</strong>
            <span>Mapped across AI, projects, governance and analytics</span>
          </div>
        </div>
      </section>

      <section className="ia-train-featured">
        <div className="ia-train-wrap">
          <div className="ia-train-featured-head">
            <div>
              <h2>Explore featured academies</h2>
              <p>
                Structured academies with listed programmes. Award status, dates and fees appear only
                when they are confirmed on each course page.
              </p>
            </div>
          </div>
          <ul className="ia-train-cards">
            {featured.map((academy) =>
              academy ? (
                <li key={academy.slug}>
                  <Link href={`/training/${academy.slug}`} className="ia-train-card">
                    <span
                      className="ia-train-card-cover"
                      style={{ backgroundImage: `url(${academyImage(academy.slug)})` }}
                    >
                      <span>{academy.title}</span>
                    </span>
                    <span className="ia-train-card-body">
                      <small>Academy</small>
                      <strong>{academy.title}</strong>
                      <em>
                        {academy.programmes.length} programmes · Request a cohort when ready
                      </em>
                      <span className="ia-train-card-more">View academy →</span>
                    </span>
                  </Link>
                </li>
              ) : null,
            )}
          </ul>
          <div className="ia-train-featured-foot">
            <Link className="ia-btn ghost" href="/certifications">
              View all programmes
            </Link>
            <p>Programmes are listed publicly only after syllabus and award status are confirmed.</p>
          </div>
        </div>
      </section>

      <section className="ia-train-why">
        <div className="ia-train-wrap">
          <h2>Why professionals choose IntelliAfrica training</h2>
          <p className="ia-train-section-lead">
            Built for practitioners, team leads and directors who need AI, project, governance and
            analytics capability they can apply at work.
          </p>
          <ul className="ia-train-reasons">
            {reasons.map((reason) => (
              <li key={reason.title}>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ia-train-proof">
        <div className="ia-train-wrap">
          <h2>Your learning path</h2>
          <p className="ia-train-section-lead">
            From choosing a subject to proving what you completed—without inventing dates or awards.
          </p>
          <ol className="ia-train-steps">
            {proofSteps.map((step, index) => (
              <li key={step.title}>
                <span>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ia-train-org">
        <div className="ia-train-wrap ia-train-org-panel">
          <div>
            <p className="ia-train-eyebrow light">For organisations</p>
            <h2>Build competence across your teams</h2>
            <p>
              Assign academies by role, run closed cohorts, or combine training with consulting. One
              enquiry covers corporate programmes, executive briefings and advisory work.
            </p>
            <ul>
              <li>Flexible team cohorts</li>
              <li>Role-based pathways</li>
              <li>Clear award statements per course</li>
              <li>Consulting when delivery needs support</li>
            </ul>
            <Link className="ia-btn" href="/contact?type=CORPORATE&from=/training">
              Enquire for teams
            </Link>
          </div>
          <img src="/institute/consulting-workshop.jpg" alt="Team workshop discussion" />
        </div>
      </section>

      <section className="ia-train-faq">
        <div className="ia-train-wrap">
          <h2>Your questions answered</h2>
          <p className="ia-train-section-lead">
            If you need a programme recommendation or a team quote, send an enquiry from Contact.
          </p>
          <div className="ia-train-faq-list">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ia-train-close">
        <div className="ia-train-wrap">
          <h2>Ready to choose a programme?</h2>
          <p>Open the certifications catalogue or tell us what outcome you need.</p>
          <div className="ia-train-actions">
            <Link className="ia-btn" href="/certifications">
              Browse programmes
            </Link>
            <Link className="ia-btn ghost light" href="/contact?from=/training">
              Contact us
            </Link>
          </div>
        </div>
      </section>

      <InstituteFooter />
    </div>
  );
}
