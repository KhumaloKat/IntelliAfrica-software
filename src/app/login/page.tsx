import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LoginForm } from "@/components/auth/LoginForm";
import { GeoAuthShell } from "@/components/geo/GeoAuthShell";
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
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const session = await auth();
  const { callbackUrl } = await searchParams;
  const safeCallback = getSafeCallbackUrl(callbackUrl, "");

  if (session?.user?.role) {
    redirect(resolvePostLoginPath(session.user.role, callbackUrl));
  }

  return (
    <GeoAuthShell
      eyebrow="Your account"
      title="Login"
      lead="Access training, project workspaces and IntelliAfrica GeoElevate services."
    >
      <LoginForm callbackUrl={safeCallback || undefined} />
    </GeoAuthShell>
  );
}
