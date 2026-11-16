"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  academies,
  claimLabel,
  programmes,
  type ClaimType,
} from "@/lib/institute-catalogue";
import { academyImage } from "@/lib/academy-images";
import { pathways } from "@/lib/institute";
import "@/styles/institute-certifications.css";

type SortKey = "az" | "za" | "academy" | "duration";

const claimFilters: { value: "all" | ClaimType; label: string }[] = [
  { value: "all", label: "All award types" },
  { value: "completion", label: "Completion record" },
  { value: "independent-prep", label: "Exam preparation" },
  { value: "authorised", label: "Authorised training" },
];

const prepCount = programmes.filter((item) => item.claim === "independent-prep").length;

export function CertificationListing() {
  const [query, setQuery] = useState("");
  const [academySlug, setAcademySlug] = useState("all");
  const [claim, setClaim] = useState<(typeof claimFilters)[number]["value"]>("all");
  const [sort, setSort] = useState<SortKey>("az");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = programmes.filter((programme) => {
      if (academySlug !== "all" && programme.academySlug !== academySlug) return false;
      if (claim !== "all" && programme.claim !== claim) return false;
      if (!needle) return true;
      return (
        programme.title.toLowerCase().includes(needle) ||
        programme.academyTitle.toLowerCase().includes(needle) ||
        programme.credentialOwner.toLowerCase().includes(needle) ||
        programme.summary.toLowerCase().includes(needle)
      );
    });

    return filtered.sort((a, b) => {
      if (sort === "za") return b.title.localeCompare(a.title);
      if (sort === "academy") {
        return a.academyTitle.localeCompare(b.academyTitle) || a.title.localeCompare(b.title);
      }
      if (sort === "duration") return a.duration.localeCompare(b.duration);
      return a.title.localeCompare(b.title);
    });
  }, [academySlug, claim, query, sort]);

  return (
    <div className="ia-certs">
      <header className="ia-certs-hero">
        <div className="ia-certs-wrap">
          <h1>Certification programmes</h1>
          <p>
            Preparatory and professional programmes across AI, projects, governance, cyber risk,
            ERP and analytics. IntelliAfrica classes are independent of the examining body unless a
            course page states that the course is officially authorised.
          </p>
          <dl className="ia-certs-stats">
            <div>
              <dt>{programmes.length}</dt>
              <dd>Programmes listed</dd>
            </div>
            <div>
              <dt>{academies.length}</dt>
              <dd>Training academies</dd>
            </div>
            <div>
              <dt>{pathways.length}</dt>
              <dd>Popular pathways</dd>
            </div>
            <div>
              <dt>{prepCount}</dt>
              <dd>Exam preparation courses</dd>
            </div>
          </dl>
        </div>
      </header>

      <section className="ia-certs-toolbar">
        <div className="ia-certs-wrap ia-certs-toolbar-row">
          <label className="ia-certs-search">
            <span className="ia-sr">Search programmes</span>
            <i className="fa fa-search" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search programmes, academies or topics"
            />
          </label>
          <label>
            <span className="ia-sr">Academy</span>
            <select value={academySlug} onChange={(event) => setAcademySlug(event.target.value)}>
              <option value="all">All academies</option>
              {academies.map((academy) => (
                <option key={academy.slug} value={academy.slug}>
                  {academy.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="ia-sr">Award type</span>
            <select
              value={claim}
              onChange={(event) => setClaim(event.target.value as (typeof claimFilters)[number]["value"])}
            >
              {claimFilters.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="ia-sr">Sort</span>
            <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>
              <option value="az">Sort: Title A–Z</option>
              <option value="za">Sort: Title Z–A</option>
              <option value="academy">Sort: Academy</option>
              <option value="duration">Sort: Duration</option>
            </select>
          </label>
        </div>
      </section>

      <section className="ia-certs-results">
        <div className="ia-certs-wrap">
          <p className="ia-certs-count">
            {results.length} programmes. Dates, fees and authorisation appear only after they are
            confirmed.
          </p>
          <ul className="ia-certs-grid">
            {results.map((programme) => (
              <li key={programme.slug}>
                <Link href={`/courses/${programme.slug}`} className="ia-certs-card">
                  <span
                    className="ia-certs-card-cover"
                    style={{ backgroundImage: `url(${academyImage(programme.academySlug)})` }}
                  >
                    <span>{programme.academyTitle}</span>
                  </span>
                  <span className="ia-certs-card-body">
                    <small>{programme.academyTitle}</small>
                    <strong>{programme.title}</strong>
                    <em>
                      {programme.duration} · {programme.level}
                    </em>
                    <span className="ia-certs-card-meta">{claimLabel(programme.claim)}</span>
                    <span className="ia-certs-card-more">View programme →</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {results.length === 0 ? (
            <p className="ia-certs-empty">No programmes match those filters.</p>
          ) : null}
        </div>
      </section>

      <section className="ia-certs-close">
        <div className="ia-certs-wrap">
          <p className="ia-certs-kicker">Need a cohort</p>
          <h2>Request dates and fees for a programme</h2>
          <p>
            Tell us the programme or pathway you need. Exam vouchers, prerequisites and authorisation
            status are confirmed on each course before enrolment.
          </p>
          <div className="ia-certs-close-actions">
            <Link className="ia-btn" href="/contact?from=/certifications">
              Contact us
            </Link>
            <Link className="ia-btn ghost" href="/training">
              Back to training
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
