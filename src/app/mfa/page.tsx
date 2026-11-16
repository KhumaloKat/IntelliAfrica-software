import { MfaForm } from "@/components/auth/MfaForm";
import { GeoAuthShell } from "@/components/geo/GeoAuthShell";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Sign-in code",
  description: "Second step for an IntelliAfrica admin or instructor sign-in.",
};

export default async function MfaPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; callbackUrl?: string }>;
}) {
  const { email, callbackUrl } = await searchParams;
  return (
    <GeoAuthShell
      eyebrow="Staff sign-in"
      title="Enter your code"
      lead="Admin and instructor accounts need a second code after the password. The code expires in 10 minutes."
    >
      <MfaForm email={email?.trim().toLowerCase() ?? ""} callbackUrl={callbackUrl} />
    </GeoAuthShell>
  );
}
