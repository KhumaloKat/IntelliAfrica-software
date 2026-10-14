"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  requestPasswordResetAction,
  type AuthNoticeState,
} from "@/lib/auth/verification-actions";

const initial: AuthNoticeState = { error: "", message: "" };

export function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(requestPasswordResetAction, initial);

  return (
    <form className="ge-form ge-auth-form" action={formAction}>
      <h2>Forgot password</h2>
      <p className="ge-muted">
        Enter your email and we will send a reset code if an account exists.
      </p>
      <input name="email" type="email" autoComplete="email" placeholder="Email *" required />
      {state.error ? (
        <p className="auth-form-error" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p className="auth-form-success" role="status">
          {state.message}
        </p>
      ) : null}
      <button type="submit" disabled={pending}>
        {pending ? "Sending..." : "Send reset code"}
      </button>
      <p className="auth-form-copy">
        <Link href="/reset-password">I already have a code</Link>
        {" · "}
        <Link href="/login">Back to login</Link>
      </p>
    </form>
  );
}
