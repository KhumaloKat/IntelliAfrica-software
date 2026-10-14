import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { GeoAuthShell } from "@/components/geo/GeoAuthShell";
import { getSafeCallbackUrl, resolvePostLoginPath } from "@/lib/auth/callback-url";
import { site } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Register",
  description: `Create a ${site.name} student account.`,
};

export default async function RegisterPage({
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
      eyebrow="Join IntelliAfrica"
      title="Register"
      lead="Create a student account for GeoElevate training and certification pathways."
    >
      <RegisterForm callbackUrl={safeCallback || undefined} />
    </GeoAuthShell>
  );
}
