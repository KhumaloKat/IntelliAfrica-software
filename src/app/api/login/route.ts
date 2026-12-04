import { AuthError } from "next-auth";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { signIn } from "@/auth";
import { resolvePostLoginPath } from "@/lib/auth/callback-url";
import { sendStudentVerification } from "@/lib/auth/verification-actions";
import { loginSchema } from "@/lib/auth/schemas";
import { prisma } from "@/lib/db";

function isNextRedirect(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof (error as { digest: unknown }).digest === "string" &&
    (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
  );
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  const callbackUrl = formData.get("callbackUrl");

  if (!parsed.success) {
    redirect("/login?error=1");
  }

  const email = parsed.data.email.trim().toLowerCase();
  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isEmailVerified: true,
      passwordHash: true,
    },
  });
  const passwordMatches = user
    ? await bcrypt.compare(parsed.data.password, user.passwordHash)
    : false;

  if (!user || !passwordMatches) {
    redirect("/login?error=1");
  }

  const callback =
    typeof callbackUrl === "string" && callbackUrl
      ? `&callbackUrl=${encodeURIComponent(callbackUrl)}`
      : "";

  if (user.role === "ADMIN" || user.role === "INSTRUCTOR") {
    const { issueHashedToken, generateOtp, OTP_TTL_MS } = await import("@/lib/auth/otp");
    const { sendPlainEmail } = await import("@/lib/email/resend");
    const otp = generateOtp();
    await issueHashedToken(user.id, "ADMIN_MFA", otp, OTP_TTL_MS);
    const mailed = await sendPlainEmail({
      to: user.email,
      subject: "IntelliAfrica sign-in code",
      text: `Your IntelliAfrica sign-in code is ${otp}. It expires in 10 minutes.`,
    });
    if (!mailed.ok && process.env.NODE_ENV !== "production") {
      console.info(`[mfa] sign-in code for ${user.email}: ${otp}`);
    }
    redirect(`/mfa?email=${encodeURIComponent(email)}${callback}`);
  }

  if (user.role === "STUDENT" && !user.isEmailVerified) {
    const mail = await sendStudentVerification({
      id: user.id,
      name: user.name,
      email: user.email,
    });
    const mailQuery = mail.sent ? "" : "&mail=0";
    redirect(`/verify-email?email=${encodeURIComponent(email)}${callback}${mailQuery}`);
  }

  const destination = resolvePostLoginPath(
    user.role === "ADMIN"
      ? "ADMIN"
      : user.role === "INSTRUCTOR"
        ? "INSTRUCTOR"
        : user.role === "EMPLOYER"
          ? "EMPLOYER"
          : "STUDENT",
    typeof callbackUrl === "string" ? callbackUrl : undefined,
  );

  try {
    await signIn("credentials", {
      email,
      password: parsed.data.password,
      redirect: false,
    });
  } catch (error) {
    if (isNextRedirect(error)) {
      throw error;
    }
    if (error instanceof AuthError) {
      redirect("/login?error=1");
    }
    console.error("[login]", error);
    redirect("/login?error=1");
  }

  redirect(destination);
}
