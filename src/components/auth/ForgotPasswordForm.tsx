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
    <form id="contact" action={formAction}>
      <div className="row">
        <div className="col-lg-12">
          <h2>Forgot password</h2>
          <p className="auth-form-copy">
            Enter your email and we will send a reset code if an account exists.
          </p>
        </div>
        <div className="col-lg-12">
          <fieldset>
            <input name="email" type="email" autoComplete="email" placeholder="YOUR EMAIL...*" required />
          </fieldset>
        </div>
        {state.error ? (
          <div className="col-lg-12">
            <p className="auth-form-error" role="alert">
              {state.error}
            </p>
          </div>
        ) : null}
        {state.message ? (
          <div className="col-lg-12">
            <p className="auth-form-success" role="status">
              {state.message}
            </p>
          </div>
        ) : null}
        <div className="col-lg-12">
          <fieldset>
            <button type="submit" className="button" disabled={pending}>
              {pending ? "Sending..." : "Send reset code"}
            </button>
          </fieldset>
        </div>
        <div className="col-lg-12">
          <p className="auth-form-copy">
            <Link href="/reset-password">I already have a code</Link>
            {" · "}
            <Link href="/login">Back to login</Link>
          </p>
        </div>
      </div>
    </form>
  );
}
