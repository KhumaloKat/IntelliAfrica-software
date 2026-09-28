"use client";

import Link from "next/link";
import { useActionState } from "react";
import { OtpInput } from "@/components/auth/OtpInput";
import {
  resetPasswordAction,
  type AuthNoticeState,
} from "@/lib/auth/verification-actions";
import { PASSWORD_POLICY_COPY } from "@/lib/auth/password-policy";

const initial: AuthNoticeState = { error: "", message: "" };

export function ResetPasswordForm({ email }: { email?: string }) {
  const [state, formAction, pending] = useActionState(resetPasswordAction, initial);

  return (
    <form id="contact" action={formAction}>
      <div className="row">
        <div className="col-lg-12">
          <h2>Reset password</h2>
          <p className="auth-form-copy">{PASSWORD_POLICY_COPY}</p>
        </div>
        <div className="col-lg-12">
          <fieldset>
            <input
              name="email"
              type="email"
              defaultValue={email}
              autoComplete="email"
              placeholder="YOUR EMAIL...*"
              required
            />
          </fieldset>
        </div>
        <div className="col-lg-12">
          <OtpInput disabled={pending} />
        </div>
        <div className="col-lg-12">
          <fieldset>
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="NEW PASSWORD...*"
              required
            />
          </fieldset>
        </div>
        <div className="col-lg-12">
          <fieldset>
            <input
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="CONFIRM PASSWORD...*"
              required
            />
          </fieldset>
        </div>
        {state.error ? (
          <div className="col-lg-12">
            <p className="auth-form-error" role="alert">
              {state.error}
            </p>
          </div>
        ) : null}
        <div className="col-lg-12">
          <fieldset>
            <button type="submit" className="button" disabled={pending}>
              {pending ? "Updating..." : "Reset password"}
            </button>
          </fieldset>
        </div>
        <div className="col-lg-12">
          <p className="auth-form-copy">
            <Link href="/login">Back to login</Link>
          </p>
        </div>
      </div>
    </form>
  );
}
