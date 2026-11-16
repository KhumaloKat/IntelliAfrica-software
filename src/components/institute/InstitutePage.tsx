import Link from "next/link";
import type { ReactNode } from "react";
import { InstituteFooter } from "@/components/institute/InstituteFooter";

export function InstitutePage({
  eyebrow,
  title,
  lead,
  action,
  tone = "plain",
  photo = "/institute/hero-advisor.jpg",
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  action?: ReactNode;
  tone?: "plain" | "stage" | "story" | "center";
  photo?: string;
  children?: ReactNode;
}) {
  return (
    <div className="ia-public">
      {tone === "stage" ? (
        <section className="ia-stage">
          <div className="container ia-stage-hero ia-stage-page">
            <div className="ia-stage-panel">
              <p className="ia-kicker">{eyebrow}</p>
              <h1>{title}</h1>
              <p>{lead}</p>
              {action}
            </div>
            <img className="ia-stage-photo" src={photo} alt="" />
          </div>
        </section>
      ) : null}
      {tone === "story" ? (
        <section className="ia-story-hero">
          <div className="container">
            <div>
              <p className="ia-kicker">{eyebrow}</p>
              <h1>{title}</h1>
              <p>{lead}</p>
              {action}
            </div>
            <img src={photo} alt="" />
          </div>
        </section>
      ) : null}
      {tone === "center" ? (
        <section className="ia-center-hero">
          <div className="container">
            <p className="ia-kicker">{eyebrow}</p>
            <h1>{title}</h1>
            <p>{lead}</p>
            {action}
          </div>
        </section>
      ) : null}
      {tone === "plain" ? (
        <section className="ia-plain-hero">
          <div className="container">
            <p className="ia-kicker">{eyebrow}</p>
            <h1>{title}</h1>
            <p>{lead}</p>
            {action}
          </div>
        </section>
      ) : null}
      {children}
      <InstituteFooter />
    </div>
  );
}

export function EnquireActions({
  primaryHref = "/contact",
  primaryLabel = "Request a proposal",
}: {
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <div className="ia-actions">
      <Link className="ia-btn dark" href={primaryHref}>
        {primaryLabel}
      </Link>
      <Link className="ia-btn ghost" href="/training">
        Explore training
      </Link>
    </div>
  );
}
