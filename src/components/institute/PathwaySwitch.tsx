"use client";

import { useState } from "react";
import { pathwayGroups, pathways, pathwaySteps, type PathwayGroup } from "@/lib/institute";

type Filter = "all" | PathwayGroup;

const tabs: { id: Filter; label: string }[] = [
  { id: "all", label: "All pathways" },
  ...pathwayGroups.map((group) => ({ id: group.id, label: group.label })),
];

const groupLabel = Object.fromEntries(pathwayGroups.map((group) => [group.id, group.label]));

export function PathwaySwitch() {
  const [active, setActive] = useState<Filter>("all");
  const [wave, setWave] = useState(0);
  const shown = active === "all" ? pathways : pathways.filter((path) => path.group === active);

  return (
    <div className="ia-paths">
      <div className="ia-paths-tabs" role="tablist" aria-label="Pathway groups">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={tab.id === active}
            className={tab.id === active ? "is-on" : ""}
            onClick={() => {
              setActive(tab.id);
              setWave((value) => value + 1);
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <ul className="ia-paths-grid" key={wave}>
        {shown.map((path, index) => (
          <li key={path.slug} className="ia-path-enter" style={{ animationDelay: `${index * 70}ms` }}>
            <a className={`ia-path-card is-${path.group}`} href={`#path-${path.slug}`}>
              <span className="ia-path-tag">{groupLabel[path.group]}</span>
              <span className="ia-path-icon" aria-hidden="true">
                <i className={`fa ${path.icon}`} />
              </span>
              <strong>{path.name}</strong>
              <small>{pathwaySteps(path.sequence).length} stages</small>
              <span className="ia-path-more">View pathway →</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
