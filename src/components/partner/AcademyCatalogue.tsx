"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  academyProgrammes,
  credentialFilters,
  type AcademyProgramme,
  type CredentialFilter,
} from "@/lib/academy-programmes";

const any = "any";

const domains = ["any", ...new Set(academyProgrammes.map((item) => item.domain))];
const levels = ["any", ...new Set(academyProgrammes.map((item) => item.level))];
const formats = ["any", ...new Set(academyProgrammes.map((item) => item.format))];
const durations = ["any", ...new Set(academyProgrammes.map((item) => item.duration))];

function credentialLine(programme: AcademyProgramme) {
  if (programme.credentialTags.includes("vendor")) {
    return "IntelliAfrica certificate · vendor-exam preparation";
  }
  return "IntelliAfrica certificate";
}

export function AcademyCatalogue() {
  const [domain, setDomain] = useState(any);
  const [level, setLevel] = useState(any);
  const [format, setFormat] = useState(any);
  const [duration, setDuration] = useState(any);
  const [credential, setCredential] = useState<typeof any | CredentialFilter>(any);

  const results = useMemo(
    () =>
      academyProgrammes.filter((item) => {
        if (domain !== any && item.domain !== domain) return false;
        if (level !== any && item.level !== level) return false;
        if (format !== any && item.format !== format) return false;
        if (duration !== any && item.duration !== duration) return false;
        if (credential !== any && !item.credentialTags.includes(credential)) return false;
        return true;
      }),
    [domain, level, format, duration, credential],
  );

  return (
    <div className="px-page">
      <section className="px-page-hero">
        <div className="px-wrap">
          <p className="px-kicker">Academy</p>
          <h1>Software and AI programmes</h1>
          <p className="px-lead">
            Eight programmes for people who build, test, operate or apply software and AI. Dates and fees are published
            when a cohort is confirmed.
          </p>
        </div>
      </section>

      <section className="px-section" aria-labelledby="credentials-heading">
        <div className="px-wrap">
          <p className="px-kicker">Credentials</p>
          <h2 id="credentials-heading">What a programme can and cannot award</h2>
          <p className="px-note">
            Each programme page states the award in a credentials table. A QCTO pathway is listed only where the
            programme is actually accredited.
          </p>
          <div className="px-service-grid px-service-grid-3">
            <article className="px-service">
              <h3>IntelliAfrica certificate</h3>
              <p>Issued by IntelliAfrica when the programme requirements are met. It is a provider certificate.</p>
            </article>
            <article className="px-service">
              <h3>Vendor-exam preparation</h3>
              <p>
                Independent preparation only, where a programme says so. The vendor sets the exam and awards any
                credential. Attendance does not award it.
              </p>
            </article>
            <article className="px-service">
              <h3>QCTO occupational award</h3>
              <p>None of these eight programmes is currently QCTO-accredited. Completion does not lead to a QCTO certificate.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-section" aria-labelledby="catalogue-heading">
        <div className="px-wrap">
          <h2 id="catalogue-heading">Programmes</h2>
          <form className="px-filters" aria-label="Filter programmes">
            <label>
              Domain
              <select value={domain} onChange={(event) => setDomain(event.target.value)}>
                <option value={any}>Any domain</option>
                {domains.filter((item) => item !== any).map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              Level
              <select value={level} onChange={(event) => setLevel(event.target.value)}>
                <option value={any}>Any level</option>
                {levels.filter((item) => item !== any).map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              Format
              <select value={format} onChange={(event) => setFormat(event.target.value)}>
                <option value={any}>Any format</option>
                {formats.filter((item) => item !== any).map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              Duration
              <select value={duration} onChange={(event) => setDuration(event.target.value)}>
                <option value={any}>Any duration</option>
                {durations.filter((item) => item !== any).map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              Credential
              <select
                value={credential}
                onChange={(event) => setCredential(event.target.value as typeof any | CredentialFilter)}
              >
                <option value={any}>Any credential</option>
                {credentialFilters.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </form>
          <p className="px-filter-count">
            {results.length} {results.length === 1 ? "programme" : "programmes"}
          </p>
          {results.length === 0 ? (
            <p className="px-empty" role="status">
              {credential === "qcto"
                ? "No programme in this catalogue currently leads to a QCTO occupational award."
                : "No programme matches these filters."}
            </p>
          ) : (
            <ul className="px-programme-list">
              {results.map((item) => (
                <li key={item.slug}>
                  <article className="px-programme">
                    <p className="px-kicker">{item.domain}</p>
                    <h3>
                      <Link href={`/training/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <p>{item.summary}</p>
                    <ul className="px-meta">
                      <li>{item.level}</li>
                      <li>{item.format}</li>
                      <li>{item.duration}</li>
                    </ul>
                    <p className="px-credential">{credentialLine(item)}</p>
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
