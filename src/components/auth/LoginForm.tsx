import Link from "next/link";

export function LoginForm({
  callbackUrl,
  error,
}: {
  callbackUrl?: string;
  error?: string;
}) {
  return (
    <form className="ge-form ge-auth-form" action="/api/login" method="post">
      <h2>Login</h2>
      <p className="ge-muted">
        Sign in with the email and password for your IntelliAfrica account.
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
      {error ? (
        <p className="auth-form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit">Login</button>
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
