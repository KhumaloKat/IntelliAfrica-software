import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { claimLabel, type Programme } from "@/lib/institute-catalogue";
import { academyImage } from "@/lib/academy-images";
import { publicSiteUrl } from "@/lib/site-url";

const faqs = [
  {
    q: "What are the prerequisites?",
    a: "The audience on this page is the entry point. A scheduled cohort can add experience rules before registration opens.",
  },
  {
    q: "Is the exam fee included?",
    a: "No exam fee is included unless a written proposal for that cohort says so.",
  },
  {
    q: "Is this training authorised?",
    a: "Only a page marked as authorised training is an official third-party course. This page states the award in the caveat.",
  },
  {
    q: "Can this be delivered privately?",
    a: "Yes. Private and corporate dates are quoted from the contact form.",
  },
];

export function InstituteCourse({ programme }: { programme: Programme }) {
  const origin = publicSiteUrl();
  const courseUrl = origin ? `${origin}/courses/${programme.slug}` : undefined;
  return (
    <div className="ia-public">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Training", ...(origin ? { item: `${origin}/training` } : {}) },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: programme.academyTitle,
                  ...(origin ? { item: `${origin}/training/${programme.academySlug}` } : {}),
                },
                { "@type": "ListItem", position: 3, name: programme.title, ...(courseUrl ? { item: courseUrl } : {}) },
              ],
            },
            {
              "@type": "Course",
              name: programme.title,
              description: `${programme.summary} ${programme.caveat}`,
              ...(courseUrl ? { url: courseUrl } : {}),
              provider: {
                "@type": "Organization",
                name: "IntelliAfrica",
              },
              educationalLevel: programme.level,
            },
          ],
        }}
      />
      <section className="ia-plain-hero">
        <div className="container">
          <p className="ia-kicker">
            <Link href="/training">Training</Link>
            {" · "}
            <Link href={`/training/${programme.academySlug}`}>{programme.academyTitle}</Link>
          </p>
          <h1>{programme.title}</h1>
          <p>{programme.summary}</p>
          <img
            className="ia-course-photo"
            src={academyImage(programme.academySlug)}
            alt=""
          />
        </div>
      </section>
      <section className="ia-section">
        <div className="container">
          <dl className="ia-facts">
            <div>
              <dt>Award</dt>
              <dd>{claimLabel(programme.claim)}</dd>
            </div>
            <div>
              <dt>Credential owner referenced</dt>
              <dd>{programme.credentialOwner}</dd>
            </div>
            <div>
              <dt>Level</dt>
              <dd>{programme.level}</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>{programme.duration}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>{programme.delivery}</dd>
            </div>
            <div>
              <dt>Next date</dt>
              <dd>No public date yet</dd>
            </div>
            <div>
              <dt>Fee</dt>
              <dd>Not published. Request a quote.</dd>
            </div>
          </dl>
          <p className="ia-note">{programme.caveat}</p>
          <h2>Who it is for</h2>
          <ul className="ia-list">
            {programme.audience.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>Outcomes</h2>
          <ul className="ia-list">
            {programme.outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2>Focus</h2>
          <ol className="ia-list">
            {programme.focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <h2>Questions</h2>
          {faqs.map((item) => (
            <p key={item.q}>
              <strong>{item.q} </strong>
              {item.a}
            </p>
          ))}
          <div className="ia-actions">
            <Link className="ia-btn" href="/contact">
              Request dates and fees
            </Link>
            <Link className="ia-btn dark" href={`/training/${programme.academySlug}`}>
              Back to {programme.academyTitle}
            </Link>
          </div>
        </div>
      </section>
      <InstituteFooter />
    </div>
  );
}
