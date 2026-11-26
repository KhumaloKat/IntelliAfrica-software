"use client";

import { useActionState, type ReactNode } from "react";
import { initialContactFormState } from "@/lib/contact/form-state";
import { submitLead } from "@/lib/leads/actions";
import type { LeadKind } from "@/lib/leads/kinds";

export function PartnerEnquiryForm({
  kind,
  source,
  title,
  intro,
  serviceLabel,
  services,
  messageLabel,
  submitLabel,
  organisationRequired = true,
  extras = [],
  consent,
}: {
  kind: Extract<LeadKind, "SOFTWARE" | "CONSULTING" | "GENERAL" | "CORPORATE">;
  source: string;
  title: string;
  intro: string;
  serviceLabel: string;
  services: readonly string[];
  messageLabel: string;
  submitLabel: string;
  organisationRequired?: boolean;
  extras?: readonly { name: string; label: string; options: readonly string[] }[];
  consent?: ReactNode;
}) {
  const [state, formAction, pending] = useActionState(submitLead, initialContactFormState);

  return (
    <form className="px-form" action={formAction} id="enquire">
      <h2>{title}</h2>
      <p>{intro}</p>
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="source" value={source} />
      <div className="ia-hp" aria-hidden="true">
        <label>
          Company website
          <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label>
        Full name
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        Work email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        {organisationRequired ? "Organisation" : "Organisation (optional)"}
        <input name="organisation" type="text" autoComplete="organization" required={organisationRequired} />
      </label>
      <label>
        Phone (optional)
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        {serviceLabel}
        <select name="service" defaultValue={services[0]}>
          {services.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
      </label>
      {extras.map((field) => (
        <label key={field.name}>
          {field.label}
          <select name={field.name} defaultValue={field.options[0]}>
            {field.options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      ))}
      <label>
        {messageLabel}
        <textarea name="message" required minLength={10} />
      </label>
      <label className="px-check">
        <input name="consent" type="checkbox" value="on" required />
        <span>{consent ?? "I consent to IntelliAfrica using these details to respond to this enquiry."}</span>
      </label>
      <button type="submit" className="px-btn" disabled={pending}>
        {pending ? "Sending…" : submitLabel}
      </button>
      {state.status !== "idle" ? (
        <p className={state.status === "error" ? "px-form-error" : "px-form-success"} role={state.status === "error" ? "alert" : "status"}>
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
