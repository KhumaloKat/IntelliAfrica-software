"use client";

import { useActionState } from "react";
import { confirmMfa } from "@/lib/auth/mfa-actions";
import type { AuthFormState } from "@/lib/auth/actions";

const initialState: AuthFormState = { error: "" };

export function MfaForm({ email, callbackUrl }: { email: string; callbackUrl?: string }) {
  const [state, action, pending] = useActionState(confirmMfa, initialState);
  return (
    <form className="ge-form ge-auth-form" action={action}>
      <h2>Sign-in code</h2>
      <p className="ge-muted">Enter the 6-digit code sent to {email || "your email"}.</p>
      <input type="hidden" name="email" value={email} />
      {callbackUrl ? <input type="hidden" name="callbackUrl" value={callbackUrl} /> : null}
      <label className="ia-field">
        Code
        <input name="otp" inputMode="numeric" autoComplete="one-time-code" required />
      </label>
      {state.error ? (
        <p className="auth-form-error" role="alert">
          {state.error}
        </p>
      ) : null}
      <button type="submit" disabled={pending}>
        {pending ? "Checking…" : "Continue"}
      </button>
    </form>
  );
}
