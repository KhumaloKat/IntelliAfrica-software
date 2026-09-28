"use client";

import { useEffect, useState } from "react";
import type { TeamOrgNode } from "@/lib/team-types";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function PersonPhoto({
  member,
  className,
}: {
  member: TeamOrgNode;
  className?: string;
}) {
  return (
    <div className={className ?? "team-org-photo"}>
      {member.image ? <img src={member.image} alt="" /> : <span>{initials(member.name)}</span>}
    </div>
  );
}

function TeamCard({
  member,
  open,
  onToggle,
}: {
  member: TeamOrgNode;
  open: boolean;
  onToggle: () => void;
}) {
  if (member.kind === "DEPARTMENT") {
    return (
      <article className="team-org-box team-org-unit">
        <h4>{member.name}</h4>
      </article>
    );
  }

  return (
    <article
      className={`team-org-box team-org-card${open ? " is-open" : ""}`}
      tabIndex={0}
      onClick={(event) => {
        event.stopPropagation();
        if (window.matchMedia("(hover: none)").matches) {
          onToggle();
        }
      }}
    >
      <PersonPhoto member={member} />
      <h4>{member.name}</h4>
      <div className="team-org-pop" role="tooltip">
        <PersonPhoto member={member} className="team-org-photo team-org-pop-photo" />
        <p className="team-org-pop-name">{member.name}</p>
        <p className="team-org-pop-role">{member.role}</p>
        <p className="team-org-pop-bio">{member.bio || member.role}</p>
      </div>
    </article>
  );
}

function TeamBranch({
  node,
  openId,
  onToggle,
}: {
  node: TeamOrgNode;
  openId: string | null;
  onToggle: (id: string) => void;
}) {
  const childCount = node.children.length;

  return (
    <li
      className={[
        "team-org-node",
        node.kind === "DEPARTMENT" ? "team-org-node-unit" : "team-org-node-person",
        childCount > 0 ? "has-children" : "is-leaf",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <TeamCard
        member={node}
        open={openId === node.id}
        onToggle={() => onToggle(node.id)}
      />
      {childCount > 0 ? (
        <ul className="team-org-children">
          {node.children.map((child) => (
            <TeamBranch
              key={child.id}
              node={child}
              openId={openId}
              onToggle={onToggle}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function TeamOrganogram({ tree }: { tree: TeamOrgNode[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    const close = () => setOpenId(null);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  if (tree.length === 0) {
    return <p className="team-org-empty">Team profiles will appear here once they are added.</p>;
  }

  return (
    <div className="team-org-scroll">
      <ul className="team-org-tree">
        {tree.map((node) => (
          <TeamBranch
            key={node.id}
            node={node}
            openId={openId}
            onToggle={(id) => setOpenId((current) => (current === id ? null : id))}
          />
        ))}
      </ul>
    </div>
  );
}
