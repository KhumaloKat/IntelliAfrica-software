"use client";

import { useActionState, useState } from "react";
import { initialContactFormState } from "@/lib/contact/form-state";
import { submitLead } from "@/lib/leads/actions";
import { type LeadKind, isLeadKind } from "@/lib/leads/kinds";

const kinds: { value: LeadKind; label: string }[] = [
  { value: "GENERAL", label: "General" },
  { value: "CORPORATE", label: "Training for an organisation" },
  { value: "EXECUTIVE", label: "Executive education" },
  { value: "CONSULTING", label: "Consulting" },
  { value: "SOFTWARE", label: "Software development" },
  { value: "PARTNERSHIP", label: "Partnership" },
];

const organisationRequired = new Set<LeadKind>(["CORPORATE", "CONSULTING", "PARTNERSHIP", "SOFTWARE"]);

export function ContactEnquiryForm({
  initialKind = "GENERAL",
  source = "/contact",
  service = "",
  topic = "",
}: {
  initialKind?: string;
  source?: string;
  service?: string;
  topic?: string;
}) {
  const [state, formAction, pending] = useActionState(submitLead, initialContactFormState);
  const [kind, setKind] = useState<LeadKind>(isLeadKind(initialKind) ? initialKind : "GENERAL");
  const needsOrganisation = organisationRequired.has(kind);

  return (
    <form className="px-form" action={formAction}>
      <h2>Send an enquiry</h2>
      <p>The team replies using the details you enter here.</p>
      <input type="hidden" name="source" value={source} />
      {service ? <input type="hidden" name="service" value={service} /> : null}
      {topic ? <input type="hidden" name="topic" value={topic} /> : null}
      <div className="ia-hp" aria-hidden="true">
        <label>
          Company website
          <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label>
        Enquiry
        <select name="kind" value={kind} onChange={(event) => setKind(event.target.value as LeadKind)}>
          {kinds.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Full name
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        {needsOrganisation ? "Organisation" : "Organisation (optional)"}
        <input name="organisation" type="text" autoComplete="organization" required={needsOrganisation} />
      </label>
      <label>
        Phone (optional)
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={10} />
      </label>
      <label className="px-check">
        <input name="consent" type="checkbox" value="on" required />
        <span>
          I consent to IntelliAfrica using these details to respond to this enquiry. This is not a request to join a
          marketing list.
        </span>
      </label>
      <button type="submit" className="px-btn" disabled={pending}>
        {pending ? "Sending…" : "Send enquiry"}
      </button>
      {state.status !== "idle" ? (
        <p className={state.status === "error" ? "px-form-error" : "px-form-success"} role={state.status === "error" ? "alert" : "status"}>
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
