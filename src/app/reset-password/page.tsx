import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { AuthShell } from "@/components/auth/AuthShell";
import { site } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Reset password",
  description: `Choose a new ${site.name} password.`,
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  return (
    <AuthShell
      eyebrow="Your account"
      title="Reset password"
      lead="Enter the code from your email and choose a new password."
    >
      <ResetPasswordForm email={email?.trim().toLowerCase()} />
    </AuthShell>
  );
}
