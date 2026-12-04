import { createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import type { EmailVerificationPurpose } from "@prisma/client";
import { prisma } from "@/lib/db";

export const OTP_TTL_MS = 10 * 60 * 1000;
export const RESEND_COOLDOWN_MS = 60 * 1000;
export const LOGIN_GRANT_TTL_MS = 2 * 60 * 1000;

function pepper() {
  return process.env.AUTH_SECRET?.trim() || process.env.NEXTAUTH_SECRET?.trim() || "intelli-africa-otp-pepper";
}

export function generateOtp() {
  return randomInt(0, 1_000_000).toString().padStart(6, "0");
}

export function hashSecret(value: string) {
  return createHmac("sha256", pepper()).update(value).digest("hex");
}

export function secretsMatch(value: string, tokenHash: string) {
  const left = Buffer.from(hashSecret(value), "hex");
  const right = Buffer.from(tokenHash, "hex");
  if (left.length !== right.length) {
    return false;
  }
  return timingSafeEqual(left, right);
}

export async function issueHashedToken(
  userId: string,
  purpose: EmailVerificationPurpose,
  rawValue: string,
  ttlMs: number,
) {
  await prisma.emailVerificationToken.updateMany({
    where: { userId, purpose, usedAt: null },
    data: { usedAt: new Date() },
  });

  return prisma.emailVerificationToken.create({
    data: {
      userId,
      purpose,
      tokenHash: hashSecret(rawValue),
      expiresAt: new Date(Date.now() + ttlMs),
    },
  });
}

export async function issueOtp(userId: string, purpose: EmailVerificationPurpose) {
  const otp = generateOtp();
  await issueHashedToken(userId, purpose, otp, OTP_TTL_MS);
  return otp;
}

export function generateLoginGrant() {
  return randomBytes(32).toString("hex");
}

export async function findActiveToken(userId: string, purpose: EmailVerificationPurpose) {
  return prisma.emailVerificationToken.findFirst({
    where: {
      userId,
      purpose,
      usedAt: null,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: "desc" },
  });
}

const resendHits = new Map<string, number>();

export function isOtpResendLimited(key: string) {
  const last = resendHits.get(key);
  const now = Date.now();
  if (last && now - last < RESEND_COOLDOWN_MS) {
    return Math.ceil((RESEND_COOLDOWN_MS - (now - last)) / 1000);
  }
  resendHits.set(key, now);
  return 0;
}
