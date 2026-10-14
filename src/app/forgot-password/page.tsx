import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { GeoAuthShell } from "@/components/geo/GeoAuthShell";
import { site } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Forgot password",
  description: `Reset your ${site.name} password.`,
};

export default function ForgotPasswordPage() {
  return (
    <GeoAuthShell
      eyebrow="Your account"
      title="Forgot password"
      lead="Enter your email and we will send a reset code if an account exists."
    >
      <ForgotPasswordForm />
    </GeoAuthShell>
  );
}
