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
    <form className="ge-form ge-auth-form" action={formAction}>
      <h2>Reset password</h2>
      <p className="ge-muted">{PASSWORD_POLICY_COPY}</p>
      <input
        name="email"
        type="email"
        defaultValue={email}
        autoComplete="email"
        placeholder="Email *"
        required
      />
      <OtpInput disabled={pending} />
      <input
        name="password"
        type="password"
        autoComplete="new-password"
        placeholder="New password *"
        required
      />
      <input
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        placeholder="Confirm password *"
        required
      />
      {state.error ? (
        <p className="auth-form-error" role="alert">
          {state.error}
        </p>
      ) : null}
      <button type="submit" disabled={pending}>
        {pending ? "Updating..." : "Reset password"}
      </button>
      <p className="auth-form-copy">
        <Link href="/login">Back to login</Link>
      </p>
    </form>
  );
}
