"use client";

import { useActionState } from "react";
import { enquirySubjects } from "@/lib/data";
import { submitContactMessage } from "@/lib/contact/actions";
import { initialContactFormState } from "@/lib/contact/form-state";

export function GeoContactForm({ heading = "Get in touch" }: { heading?: string }) {
  const [state, formAction, pending] = useActionState(
    submitContactMessage,
    initialContactFormState,
  );

  return (
    <form className="ge-form" action={formAction}>
      <h2>{heading}</h2>
      <p className="ge-muted">
        Training, corporate programmes, executive education, consulting or partnerships.
      </p>
      <input name="name" type="text" placeholder="Full name *" required />
      <input name="email" type="email" placeholder="Work email *" required />
      <select name="subject" required defaultValue="Training">
        {enquirySubjects.map((subject) => (
          <option key={subject} value={subject}>
            {subject}
          </option>
        ))}
      </select>
      <textarea name="message" placeholder="What do you want to achieve? *" required />
      <button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
      {state.status !== "idle" ? (
        <p
          className={state.status === "error" ? "contact-form-error" : "contact-form-success"}
          role={state.status === "error" ? "alert" : "status"}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
