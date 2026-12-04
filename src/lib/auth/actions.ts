"use server";

import { AuthError } from "next-auth";
import { Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { signIn, signOut } from "@/auth";
import { resolvePostLoginPath } from "@/lib/auth/callback-url";
import { sendStudentVerification } from "@/lib/auth/verification-actions";
import { loginSchema, registerSchema } from "@/lib/auth/schemas";
import { prisma } from "@/lib/db";

export type AuthFormState = {
  error: string;
  name?: string;
  email?: string;
};

function isNextRedirect(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof (error as { digest: unknown }).digest === "string" &&
    (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
  );
}

const GENERIC_LOGIN_ERROR = "Invalid email or password.";
const GENERIC_REGISTER_ERROR = "Could not create the account. Please try again.";

export async function loginAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: GENERIC_LOGIN_ERROR };
  }

  const email = parsed.data.email.trim().toLowerCase();
  const callbackUrl = formData.get("callbackUrl");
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

  if (user) {
    const matches = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (matches && (user.role === "ADMIN" || user.role === "INSTRUCTOR")) {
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
      const callback =
        typeof callbackUrl === "string" && callbackUrl
          ? `&callbackUrl=${encodeURIComponent(callbackUrl)}`
          : "";
      redirect(`/mfa?email=${encodeURIComponent(email)}${callback}`);
    }

    if (matches && user.role === "STUDENT" && !user.isEmailVerified) {
      const mail = await sendStudentVerification({
        id: user.id,
        name: user.name,
        email: user.email,
      });
      const callback =
        typeof callbackUrl === "string" && callbackUrl
          ? `&callbackUrl=${encodeURIComponent(callbackUrl)}`
          : "";
      const mailQuery = mail.sent ? "" : "&mail=0";
      redirect(
        `/verify-email?email=${encodeURIComponent(email)}${callback}${mailQuery}`,
      );
    }
  }

  try {
    const result = await signIn("credentials", {
      email,
      password: parsed.data.password,
      redirect: false,
    });

    if (
      result &&
      typeof result === "object" &&
      "error" in result &&
      result.error
    ) {
      return { error: GENERIC_LOGIN_ERROR };
    }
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

  if (!user) {
    return { error: GENERIC_LOGIN_ERROR };
  }

  redirect(
    resolvePostLoginPath(
      user.role === "ADMIN"
        ? "ADMIN"
        : user.role === "INSTRUCTOR"
          ? "INSTRUCTOR"
          : user.role === "EMPLOYER"
            ? "EMPLOYER"
            : "STUDENT",
      typeof callbackUrl === "string" ? callbackUrl : undefined,
    ),
  );
}

export async function registerAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const nameValue = String(formData.get("name") ?? "");
  const emailValue = String(formData.get("email") ?? "");
  const preserved = { name: nameValue, email: emailValue };

  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      ...preserved,
      error:
        "Enter a valid name, email, and password (8+ characters, including uppercase, lowercase, and a number).",
    };
  }

  const email = parsed.data.email.trim().toLowerCase();
  const callbackUrl = formData.get("callbackUrl");

  let user: { id: string; name: string; email: string; role: string } | null = null;

  try {
    user = await prisma.user.create({
      data: {
        name: parsed.data.name,
        email,
        passwordHash: await bcrypt.hash(parsed.data.password, 12),
        role: "STUDENT",
        isEmailVerified: false,
      },
      select: { id: true, name: true, email: true, role: true },
    });
  } catch (error) {
    if (isNextRedirect(error)) {
      throw error;
    }
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const existing = await prisma.user.findUnique({
        where: { email },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          isEmailVerified: true,
        },
      });
      if (existing && existing.role === "STUDENT" && !existing.isEmailVerified) {
        user = existing;
      } else {
        return {
          ...preserved,
          error: "An account already exists for this email. Sign in, or reset your password.",
        };
      }
    } else {
      console.error("[register] create failed", error);
      return { ...preserved, error: GENERIC_REGISTER_ERROR };
    }
  }

  if (!user) {
    return { ...preserved, error: GENERIC_REGISTER_ERROR };
  }

  const mail = await sendStudentVerification(user);
  const callback =
    typeof callbackUrl === "string" && callbackUrl
      ? `&callbackUrl=${encodeURIComponent(callbackUrl)}`
      : "";
  const mailQuery = mail.sent ? "" : "&mail=0";
  redirect(
    `/verify-email?email=${encodeURIComponent(email)}${callback}${mailQuery}`,
  );
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}
