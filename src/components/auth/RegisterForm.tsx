"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registerAction, type AuthFormState } from "@/lib/auth/actions";

const initialState: AuthFormState = { error: "" };

export function RegisterForm({ callbackUrl }: { callbackUrl?: string }) {
  const [state, formAction, pending] = useActionState(
    registerAction,
    initialState,
  );

  return (
    <form id="contact" action={formAction}>
      <div className="row">
        <div className="col-lg-12">
          <h2>Create a student account</h2>
          <p className="auth-form-copy">
            Public registration creates a student account only. Passwords need
            at least 8 characters, including uppercase, lowercase, and a number. We will email a verification code before you can sign in.
          </p>
        </div>
        {callbackUrl ? (
          <input type="hidden" name="callbackUrl" value={callbackUrl} />
        ) : null}
        <div className="col-lg-12">
          <fieldset>
            <input
              name="name"
              type="text"
              autoComplete="name"
              placeholder="YOUR NAME...*"
              required
            />
          </fieldset>
        </div>
        <div className="col-lg-12">
          <fieldset>
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="YOUR EMAIL...*"
              required
            />
          </fieldset>
        </div>
        <div className="col-lg-12">
          <fieldset>
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="PASSWORD...*"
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
            <button type="submit" id="form-submit" className="button" disabled={pending}>
              {pending ? "Creating account..." : "Register"}
            </button>
          </fieldset>
        </div>
        <div className="col-lg-12">
          <p className="auth-form-copy">
            Already registered?{" "}
            <Link
              href={
                callbackUrl
                  ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
                  : "/login"
              }
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </form>
  );
}
