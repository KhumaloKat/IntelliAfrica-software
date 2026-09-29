"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type KeyboardEvent } from "react";
import { applications } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function DroneApplications() {
  const [activeSlug, setActiveSlug] = useState(applications[0].slug);

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace("#", "");
      if (applications.some((item) => item.slug === hash)) {
        setActiveSlug(hash);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const active = applications.find((item) => item.slug === activeSlug) ?? applications[0];
  const activeIndex = Math.max(
    0,
    applications.findIndex((item) => item.slug === active.slug),
  );

  const onTabsKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
      return;
    }
    event.preventDefault();
    const next =
      event.key === "ArrowRight"
        ? (activeIndex + 1) % applications.length
        : (activeIndex - 1 + applications.length) % applications.length;
    const slug = applications[next].slug;
    setActiveSlug(slug);
    document.getElementById(`training-tab-${slug}`)?.focus();
  };

  return (
    <section className="training-areas" id="applications">
      <div className="container">
        <div className="training-areas-head">
          <SectionHeading title="Explore Our Training Areas" />
          <Link href="/courses" className="training-areas-all">
            View training courses
          </Link>
        </div>

        <div className="training-areas-tabs" role="tablist" aria-label="Training areas" onKeyDown={onTabsKeyDown}>
          {applications.map((application) => {
            const selected = application.slug === active.slug;
            return (
              <button
                key={application.slug}
                id={`training-tab-${application.slug}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="training-area-panel"
                tabIndex={selected ? 0 : -1}
                className={selected ? "is-active" : undefined}
                onClick={() => setActiveSlug(application.slug)}
              >
                {application.title}
              </button>
            );
          })}
        </div>

        <article
          className="training-areas-panel"
          id="training-area-panel"
          role="tabpanel"
          aria-labelledby={`training-tab-${active.slug}`}
          key={active.slug}
        >
          <div className="training-areas-visual">
            <Image src={active.image} alt="" fill sizes="(max-width: 991px) 100vw, 720px" />
            <span>{active.category}</span>
          </div>
          <div className="training-areas-copy">
            <p className="training-areas-index">
              {String(activeIndex + 1).padStart(2, "0")}
              <span> / {String(applications.length).padStart(2, "0")}</span>
            </p>
            <h3 id={active.slug}>{active.title}</h3>
            <p>{active.shortDescription}</p>
            <Link href="/courses">Explore courses</Link>
          </div>
        </article>
      </div>
    </section>
  );
}
