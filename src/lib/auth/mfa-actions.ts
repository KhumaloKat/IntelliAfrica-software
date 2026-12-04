"use server";

import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { signIn } from "@/auth";
import { resolvePostLoginPath } from "@/lib/auth/callback-url";
import { findActiveToken, generateLoginGrant, issueHashedToken, LOGIN_GRANT_TTL_MS, secretsMatch } from "@/lib/auth/otp";
import type { AuthFormState } from "@/lib/auth/actions";
import { prisma } from "@/lib/db";

export async function confirmMfa(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const otp = String(formData.get("otp") ?? "").replace(/\s/g, "");
  const callbackUrl = formData.get("callbackUrl");
  if (!email || !/^\d{6}$/.test(otp)) {
    return { error: "Enter the 6-digit code." };
  }
  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true, role: true },
  });
  if (!user || (user.role !== "ADMIN" && user.role !== "INSTRUCTOR")) {
    return { error: "Enter the 6-digit code." };
  }
  const token = await findActiveToken(user.id, "ADMIN_MFA");
  if (!token || !secretsMatch(otp, token.tokenHash)) {
    return { error: "That code is not valid or has expired." };
  }
  await prisma.emailVerificationToken.update({
    where: { id: token.id },
    data: { usedAt: new Date() },
  });
  const grant = generateLoginGrant();
  await issueHashedToken(user.id, "LOGIN_GRANT", grant, LOGIN_GRANT_TTL_MS);
  try {
    const result = await signIn("credentials", {
      email,
      loginGrant: grant,
      redirect: false,
    });
    if (result && typeof result === "object" && "error" in result && result.error) {
      return { error: "The sign-in could not be completed. Request a new code." };
    }
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "digest" in error &&
      typeof error.digest === "string" &&
      error.digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }
    if (error instanceof AuthError) {
      redirect("/login?error=1");
    }
    console.error("[mfa]", error);
    redirect("/login?error=1");
  }
  redirect(
    resolvePostLoginPath(
      user.role === "ADMIN" ? "ADMIN" : "INSTRUCTOR",
      typeof callbackUrl === "string" ? callbackUrl : undefined,
    ),
  );
}
