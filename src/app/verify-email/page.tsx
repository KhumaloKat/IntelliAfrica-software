import { VerifyEmailForm } from "@/components/auth/VerifyEmailForm";
import { AuthShell } from "@/components/auth/AuthShell";
import { readDevOtp } from "@/lib/auth/verification-actions";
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
  const devOtp = await readDevOtp();

  return (
    <AuthShell
      eyebrow="Your account"
      title="Verify email"
      lead="Enter the 6-digit code we sent so we can activate your student account."
    >
      <VerifyEmailForm
        email={email?.trim().toLowerCase() ?? ""}
        callbackUrl={callbackUrl}
        mailFailed={mail === "0"}
        devOtp={devOtp}
      />
    </AuthShell>
  );
}
