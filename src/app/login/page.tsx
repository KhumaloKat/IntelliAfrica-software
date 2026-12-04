import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LoginForm } from "@/components/auth/LoginForm";
import { AuthShell } from "@/components/auth/AuthShell";
import { getSafeCallbackUrl, resolvePostLoginPath } from "@/lib/auth/callback-url";
import { site } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Login",
  description: `Sign in to ${site.name}.`,
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const session = await auth();
  const { callbackUrl, error } = await searchParams;
  const safeCallback = getSafeCallbackUrl(callbackUrl, "");

  if (session?.user?.role) {
    redirect(resolvePostLoginPath(session.user.role, callbackUrl));
  }

  return (
    <AuthShell
      eyebrow="Your account"
      title="Login"
      lead="Sign in to My Learning, course progress and your student account."
    >
      <LoginForm
        callbackUrl={safeCallback || undefined}
        error={error ? "Invalid email or password." : undefined}
      />
    </AuthShell>
  );
}
