"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { caseIndustries, caseOfferLabel, caseOffers, caseStudies, type CaseOffer } from "@/lib/case-studies";

const any = "any";

export function CaseStudyList() {
  const [offer, setOffer] = useState<typeof any | CaseOffer>(any);
  const [industry, setIndustry] = useState(any);

  const results = useMemo(
    () =>
      caseStudies.filter((item) => {
        if (offer !== any && item.offer !== offer) return false;
        if (industry !== any && item.industry !== industry) return false;
        return true;
      }),
    [offer, industry],
  );

  return (
    <div className="px-page">
      <section className="px-page-hero">
        <div className="px-wrap">
          <p className="px-kicker">Case studies</p>
          <h1>Concepts, until a client approves the work</h1>
          <p className="px-lead">
            Each entry is an illustrative concept. It is not a client project. A study is published as client work only
            after that client has approved it.
          </p>
        </div>
      </section>

      <section className="px-section" aria-labelledby="studies-heading">
        <div className="px-wrap">
          <h2 id="studies-heading">Studies</h2>
          <form className="px-filters px-filters-2" aria-label="Filter case studies">
            <label>
              Work
              <select value={offer} onChange={(event) => setOffer(event.target.value as typeof any | CaseOffer)}>
                <option value={any}>Software, consulting or academy</option>
                {caseOffers.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Industry
              <select value={industry} onChange={(event) => setIndustry(event.target.value)}>
                <option value={any}>Any industry</option>
                {caseIndustries.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </form>
          <p className="px-filter-count">
            {results.length} {results.length === 1 ? "study" : "studies"}
          </p>
          {results.length === 0 ? (
            <p className="px-empty" role="status">
              No illustrative concept matches these filters.
            </p>
          ) : (
            <ul className="px-programme-list">
              {results.map((item) => (
                <li key={item.slug}>
                  <article className="px-programme">
                    <p className="px-kicker">Illustrative concept</p>
                    <h3>
                      <Link href={`/case-studies/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <p>{item.summary}</p>
                    <ul className="px-meta">
                      <li>{caseOfferLabel(item.offer)}</li>
                      <li>{item.industry}</li>
                    </ul>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
