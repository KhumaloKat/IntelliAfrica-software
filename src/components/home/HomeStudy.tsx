"use client";

import Link from "next/link";
import { useState } from "react";
import { platforms, topicGroups } from "@/lib/data";

const areas = [
  {
    id: "platforms",
    label: "Platforms",
    note: "Names identify the technology. They are not a claim of official partnership.",
    items: platforms.map((platform) => ({
      title: platform.title,
      text: platform.summary,
      href: platform.href,
    })),
  },
  {
    id: "ai-data",
    label: "AI & data",
    note: "From vocabulary and metrics through to engineering practice.",
    items: topicGroups.aiData.map((item) => ({
      title: item.title,
      text: item.text,
      href: item.href,
    })),
  },
  {
    id: "engineering",
    label: "Engineering",
    note: "Infrastructure, delivery, and the automation around them.",
    items: topicGroups.engineering.map((item) => ({
      title: item.title,
      text: item.text,
      href: item.href,
    })),
  },
  {
    id: "security",
    label: "Security",
    note: "Identity, architecture, and day-to-day operations.",
    items: topicGroups.security.map((item) => ({
      title: item.title,
      text: item.text,
      href: item.href,
    })),
  },
];

export function HomeStudy() {
  const [activeId, setActiveId] = useState(areas[0].id);
  const active = areas.find((area) => area.id === activeId) ?? areas[0];

  return (
    <section className="cloud-section" id="platforms">
      <div className="container">
        <p className="cloud-kicker">What you can study</p>
        <h2>One catalogue, four ways in.</h2>
        <div className="home-switch" role="tablist" aria-label="Study areas">
          {areas.map((area) => (
            <button
              key={area.id}
              type="button"
              role="tab"
              id={`study-tab-${area.id}`}
              aria-selected={area.id === active.id}
              aria-controls={`study-panel-${area.id}`}
              className={area.id === active.id ? "is-active" : undefined}
              onClick={() => setActiveId(area.id)}
            >
              {area.label}
            </button>
          ))}
        </div>
        <div
          role="tabpanel"
          id={`study-panel-${active.id}`}
          aria-labelledby={`study-tab-${active.id}`}
        >
          <p className="home-note">{active.note}</p>
          <ul className="home-index">
            {active.items.map((item) => (
              <li key={item.title}>
                <Link href={item.href}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
