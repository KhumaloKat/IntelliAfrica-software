"use client";

import { useActionState } from "react";
import { initialContactFormState } from "@/lib/contact/form-state";
import { requestInvoice, startCardPayment } from "@/lib/registrations/actions";

export function SessionRegisterForm({
  sessionId,
  cardCheckout,
  payfastMode,
}: {
  sessionId: string;
  cardCheckout: boolean;
  payfastMode: "sandbox" | "live" | null;
}) {
  const [state, invoiceAction, pending] = useActionState(requestInvoice, initialContactFormState);

  return (
    <form className="ge-form" action={invoiceAction}>
      <input type="hidden" name="sessionId" value={sessionId} />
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
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="ia-field">
        Phone (optional)
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label className="ia-field">
        Organisation (optional)
        <input name="organisation" type="text" autoComplete="organization" />
      </label>
      <label className="ia-consent">
        <input name="consent" type="checkbox" value="on" required />
        <span>I agree that IntelliAfrica may contact me about this registration and invoice.</span>
      </label>
      <button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Request an invoice"}
      </button>
      {cardCheckout ? (
        <button type="submit" formAction={startCardPayment}>
          Pay with PayFast{payfastMode === "sandbox" ? " sandbox" : ""}
        </button>
      ) : (
        <p className="ge-muted">
          Card checkout is unavailable until the PayFast gateway is configured. An invoice request still reserves a place.
        </p>
      )}
      {state.status !== "idle" ? (
        <p className={state.status === "error" ? "contact-form-error" : "contact-form-success"} role={state.status === "error" ? "alert" : "status"}>
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
