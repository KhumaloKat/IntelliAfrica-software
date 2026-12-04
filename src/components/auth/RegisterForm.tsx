"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registerAction, type AuthFormState } from "@/lib/auth/actions";

const initialState: AuthFormState = { error: "" };

export function RegisterForm({ callbackUrl }: { callbackUrl?: string }) {
  const [state, formAction, pending] = useActionState(registerAction, initialState);

  return (
    <form className="ge-form ge-auth-form" action={formAction}>
      <h2>Create a student account</h2>
      <p className="ge-muted">
        Public registration creates a student account only. Passwords need at least 8
        characters, including uppercase, lowercase, and a number. We will email a
        verification code before you can sign in.
      </p>
      {callbackUrl ? <input type="hidden" name="callbackUrl" value={callbackUrl} /> : null}
      <input
        name="name"
        type="text"
        autoComplete="name"
        placeholder="Full name *"
        defaultValue={state.name ?? ""}
        required
      />
      <input
        name="email"
        type="email"
        autoComplete="email"
        placeholder="Email *"
        defaultValue={state.email ?? ""}
        required
      />
      <input
        name="password"
        type="password"
        autoComplete="new-password"
        placeholder="Password *"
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
        {pending ? "Creating account..." : "Register"}
      </button>
      <p className="auth-form-copy">
        Already registered?{" "}
        <Link
          href={
            callbackUrl ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}` : "/login"
          }
        >
          Login
        </Link>
      </p>
    </form>
  );
}
