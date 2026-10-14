"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction, type AuthFormState } from "@/lib/auth/actions";

const initialState: AuthFormState = { error: "" };

export function LoginForm({ callbackUrl }: { callbackUrl?: string }) {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form className="ge-form ge-auth-form" action={formAction}>
      <h2>Login</h2>
      <p className="ge-muted">
        Sign in with the email and password for your IntelliAfrica GeoElevate account.
      </p>
      {callbackUrl ? <input type="hidden" name="callbackUrl" value={callbackUrl} /> : null}
      <input name="email" type="email" autoComplete="email" placeholder="Email *" required />
      <input
        name="password"
        type="password"
        autoComplete="current-password"
        placeholder="Password *"
        required
      />
      {state.error ? (
        <p className="auth-form-error" role="alert">
          {state.error}
        </p>
      ) : null}
      <button type="submit" disabled={pending}>
        {pending ? "Signing in..." : "Login"}
      </button>
      <p className="auth-form-copy">
        <Link href="/forgot-password">Forgot password?</Link>
      </p>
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
    </form>
  );
}
