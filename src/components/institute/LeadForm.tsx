"use client";

import { useState } from "react";
import { useActionState } from "react";
import { initialContactFormState } from "@/lib/contact/form-state";
import { submitLead } from "@/lib/leads/actions";
import { type LeadKind } from "@/lib/leads/kinds";

export function LeadForm({
  initialKind = "GENERAL",
  source = "/contact",
  service = "",
  topic = "",
}: {
  initialKind?: LeadKind;
  source?: string;
  service?: string;
  topic?: string;
}) {
  const [state, formAction, pending] = useActionState(submitLead, initialContactFormState);
  const [kind, setKind] = useState<LeadKind>(initialKind);
  const organisationRequired =
    kind === "CORPORATE" || kind === "CONSULTING" || kind === "PARTNERSHIP" || kind === "SOFTWARE";

  return (
    <form className="ge-form" action={formAction}>
      <h2>Send enquiry</h2>
      <p className="ge-muted">
        Training, corporate programmes, executive education, consulting and partnerships are all sent from this page.
      </p>
      <label className="ia-field">
        Enquiry type
        <select name="kind" value={kind} required onChange={(event) => setKind(event.target.value as LeadKind)}>
          <option value="GENERAL">General</option>
          <option value="CORPORATE">Corporate training</option>
          <option value="EXECUTIVE">Executive education</option>
          <option value="CONSULTING">Consulting</option>
          <option value="SOFTWARE">Software development</option>
          <option value="PARTNERSHIP">Partnership</option>
        </select>
      </label>
      <input type="hidden" name="source" value={source} />
      <div className="ia-hp" aria-hidden="true">
        <label>
          Company website
          <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="ia-field">
        Full name
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label className="ia-field">
        Work email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="ia-field">
        Phone (optional)
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label className="ia-field">
        {organisationRequired ? "Organisation" : "Organisation (optional)"}
        <input name="organisation" type="text" autoComplete="organization" required={organisationRequired} />
      </label>
      <label className="ia-field">
        Country
        <input name="country" type="text" autoComplete="country-name" />
      </label>
      {kind === "GENERAL" ? (
        <label className="ia-field">
          Preferred contact
          <select name="contactMethod" defaultValue="Email">
            <option>Email</option>
            <option>Phone</option>
          </select>
        </label>
      ) : null}
      {kind === "CORPORATE" ? (
        <>
          <label className="ia-field">
            Industry
            <input name="industry" type="text" />
          </label>
          <label className="ia-field">
            Training topic
            <input name="topic" type="text" required defaultValue={topic} />
          </label>
          <label className="ia-field">
            Audience role
            <input name="audience" type="text" />
          </label>
          <label className="ia-field">
            Number of learners
            <input name="learners" type="text" />
          </label>
          <label className="ia-field">
            Location or time zone
            <input name="location" type="text" />
          </label>
          <label className="ia-field">
            Classroom, virtual, or blended
            <input name="modality" type="text" />
          </label>
          <label className="ia-field">
            Preferred dates
            <input name="dates" type="text" />
          </label>
          <label className="ia-field">
            Budget band (optional)
            <input name="budget" type="text" />
          </label>
          <label className="ia-field">
            Procurement requirements
            <input name="procurement" type="text" />
          </label>
        </>
      ) : null}
      {kind === "EXECUTIVE" ? (
        <>
          <label className="ia-field">
            Audience
            <input name="audience" type="text" required />
          </label>
          <label className="ia-field">
            Preferred dates
            <input name="dates" type="text" />
          </label>
        </>
      ) : null}
      {kind === "CONSULTING" || kind === "SOFTWARE" ? (
        <>
          <label className="ia-field">
            Your role
            <input name="role" type="text" />
          </label>
          <label className="ia-field">
            Service of interest
            <input name="service" type="text" required defaultValue={service} />
          </label>
          <label className="ia-field">
            Estimated project scale
            <input name="scale" type="text" />
          </label>
          <label className="ia-field">
            Preferred kickoff
            <input name="kickoff" type="text" />
          </label>
          <p className="ge-muted">Do not include confidential information in this form.</p>
        </>
      ) : null}
      <label className="ia-field">
        {kind === "CONSULTING" || kind === "SOFTWARE"
          ? "Describe the problem you want to solve"
          : kind === "PARTNERSHIP"
            ? "What kind of partnership are you proposing?"
            : "What do you want to achieve?"}
        <textarea name="message" required />
      </label>
      <label className="ia-consent">
        <input name="consent" type="checkbox" value="on" required />
        <span>I agree that IntelliAfrica may contact me about this enquiry.</span>
      </label>
      <button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send enquiry"}
      </button>
      {state.status !== "idle" ? (
        <p className={state.status === "error" ? "contact-form-error" : "contact-form-success"} role={state.status === "error" ? "alert" : "status"}>
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
