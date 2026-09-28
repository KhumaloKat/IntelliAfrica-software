"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction, type AuthFormState } from "@/lib/auth/actions";

const initialState: AuthFormState = { error: "" };

export function LoginForm({ callbackUrl }: { callbackUrl?: string }) {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form id="contact" action={formAction}>
      <div className="row">
        <div className="col-lg-12">
          <h2>Login</h2>
          <p className="auth-form-copy">
            Sign in with the email and password for your IntelliAfrica account.
          </p>
        </div>
        {callbackUrl ? (
          <input type="hidden" name="callbackUrl" value={callbackUrl} />
        ) : null}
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
              autoComplete="current-password"
              placeholder="PASSWORD...*"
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
              {pending ? "Signing in..." : "Login"}
            </button>
          </fieldset>
        </div>
        <div className="col-lg-12">
          <p className="auth-form-copy">
            <Link href="/forgot-password">Forgot password?</Link>
          </p>
        </div>
        <div className="col-lg-12">
          <p className="auth-form-copy">
            Need an account?{" "}
            <Link
              href={
                callbackUrl
                  ? `/register?callbackUrl=${encodeURIComponent(callbackUrl)}`
                  : "/register"
              }
            >
              Register as a student
            </Link>
          </p>
        </div>
      </div>
    </form>
  );
}
