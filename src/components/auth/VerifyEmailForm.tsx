"use client";

import Link from "next/link";
import { useActionState } from "react";
import { OtpInput } from "@/components/auth/OtpInput";
import {
  resendVerificationOtpAction,
  verifyEmailAction,
  type AuthNoticeState,
} from "@/lib/auth/verification-actions";

const initial: AuthNoticeState = { error: "", message: "" };

export function VerifyEmailForm({
  email,
  callbackUrl,
  mailFailed,
}: {
  email: string;
  callbackUrl?: string;
  mailFailed?: boolean;
}) {
  const [verifyState, verifyAction, verifying] = useActionState(verifyEmailAction, initial);
  const [resendState, resendAction, resending] = useActionState(
    resendVerificationOtpAction,
    initial,
  );

  return (
    <div className="ge-auth-form">
      <form className="ge-form" action={verifyAction}>
        <h2>Verify your email</h2>
        <p className="ge-muted">
          Enter the 6-digit code we emailed to <strong>{email || "your email"}</strong>.
          Check spam if it is not in your inbox.
        </p>
        {mailFailed ? (
          <p className="auth-form-error" role="alert">
            We could not send that email just now. Use Resend code after EmailJS Gmail has
            send permission, or try again shortly.
          </p>
        ) : null}
        <input type="hidden" name="email" value={email} />
        {callbackUrl ? <input type="hidden" name="callbackUrl" value={callbackUrl} /> : null}
        <OtpInput disabled={verifying} />
        {verifyState.error ? (
          <p className="auth-form-error" role="alert">
            {verifyState.error}
          </p>
        ) : null}
        <button type="submit" disabled={verifying || !email}>
          {verifying ? "Verifying..." : "Verify email"}
        </button>
      </form>
      <form className="ge-form" action={resendAction}>
        <input type="hidden" name="email" value={email} />
        <p className="auth-form-copy">
          Didn&apos;t receive it?{" "}
          <button type="submit" className="auth-text-button" disabled={resending || !email}>
            {resending ? "Sending..." : "Resend code"}
          </button>
        </p>
        {resendState.error ? (
          <p className="auth-form-error" role="alert">
            {resendState.error}
          </p>
        ) : null}
        {resendState.message ? (
          <p className="auth-form-success" role="status">
            {resendState.message}
          </p>
        ) : null}
        <p className="auth-form-copy">
          <Link href="/login">Back to login</Link>
        </p>
      </form>
    </div>
  );
}
