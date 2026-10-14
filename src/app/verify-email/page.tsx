import { VerifyEmailForm } from "@/components/auth/VerifyEmailForm";
import { GeoAuthShell } from "@/components/geo/GeoAuthShell";
import { site } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Verify email",
  description: `Verify your ${site.name} student account.`,
};

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; callbackUrl?: string; mail?: string }>;
}) {
  const { email, callbackUrl, mail } = await searchParams;

  return (
    <GeoAuthShell
      eyebrow="Your account"
      title="Verify email"
      lead="Enter the 6-digit code we sent so we can activate your student account."
    >
      <VerifyEmailForm
        email={email?.trim().toLowerCase() ?? ""}
        callbackUrl={callbackUrl}
        mailFailed={mail === "0"}
      />
    </GeoAuthShell>
  );
}
