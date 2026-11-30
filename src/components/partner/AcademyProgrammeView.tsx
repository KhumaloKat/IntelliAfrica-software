import Link from "next/link";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { PartnerEnquiryForm } from "@/components/partner/PartnerEnquiryForm";
import { programmeImage, type AcademyProgramme } from "@/lib/academy-programmes";

export function AcademyProgrammeView({ programme }: { programme: AcademyProgramme }) {
  const facts = [
    ["Level", programme.level],
    ["Duration", programme.duration],
    ["Format", programme.format],
    ["Effort", programme.effort],
    ["Starting point", programme.prerequisite],
    ["Next public date", "No public cohort is scheduled"],
    ["Fee", "Quoted when a cohort is confirmed"],
  ] as const;

  return (
    <>
      <article className="px-page">
        <section className="px-page-hero">
          <div className="px-wrap px-page-hero-grid">
            <div>
              <p className="px-kicker">
                <Link href="/training">Academy</Link>
              </p>
              <h1>{programme.title}</h1>
              <p className="px-lead">{programme.summary}</p>
            </div>
            <img src={programmeImage(programme.slug)} alt="" />
          </div>
        </section>

        <section className="px-section" aria-labelledby="facts-heading">
          <div className="px-wrap">
            <h2 id="facts-heading">Programme facts</h2>
            <dl className="px-facts">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="px-section" aria-labelledby="outcomes-heading">
          <div className="px-wrap px-split">
            <div>
              <p className="px-kicker">Outcomes</p>
              <h2 id="outcomes-heading">What you should be able to do</h2>
              <ul className="px-check-list">
                {programme.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="px-kicker">Curriculum</p>
              <h2>What the programme covers</h2>
              <ol className="px-curriculum">
                {programme.curriculum.map((item, index) => (
                  <li key={item.title}>
                    <span>{index + 1}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="px-section" aria-labelledby="evidence-heading">
          <div className="px-wrap">
            <p className="px-kicker">Assessment</p>
            <h2 id="evidence-heading">Evidence of learning</h2>
            <p className="px-note">
              These are the records a cohort produces. They support the IntelliAfrica certificate. They are not a vendor
              exam result and they are not a QCTO assessment.
            </p>
            <div className="px-service-grid px-service-grid-3">
              {programme.assessment.map((item) => (
                <article key={item.title} className="px-service">
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-section" aria-labelledby="award-heading">
          <div className="px-wrap">
            <p className="px-kicker">Credentials</p>
            <h2 id="award-heading">What this programme awards</h2>
            <table className="px-cred">
              <thead>
                <tr>
                  <th scope="col">Credential</th>
                  <th scope="col">Status</th>
                  <th scope="col">What that means</th>
                </tr>
              </thead>
              <tbody>
                {programme.credentials.map((item) => (
                  <tr key={item.name}>
                    <th scope="row">{item.name}</th>
                    <td>{item.status}</td>
                    <td>{item.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="px-enquire" id="enquire" aria-labelledby="programme-enquire-heading">
          <div className="px-wrap px-split">
            <div>
              <p className="px-kicker">Next step</p>
              <h2 id="programme-enquire-heading">Ask about a cohort</h2>
              <p>
                Tell us whether you are enquiring for yourself or for a team. We will reply with the current status of
                this programme. Dates and fees are confirmed in writing before anyone is enrolled.
              </p>
            </div>
            <PartnerEnquiryForm
              kind="GENERAL"
              organisationRequired={false}
              source={`/training/${programme.slug}`}
              title={programme.title}
              intro="Do not include confidential information in this form."
              serviceLabel="Who is this for?"
              services={["Myself", "A team", "Not sure yet"]}
              messageLabel="What do you want this programme to help with?"
              submitLabel="Send enquiry"
            />
          </div>
        </section>
      </article>
      <InstituteFooter />
    </>
  );
}
