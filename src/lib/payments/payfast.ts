import { createHash, timingSafeEqual } from "node:crypto";
import { centsToPayfastAmount } from "@/lib/payments/money";
import { publicSiteUrl } from "@/lib/site-url";

export type PayfastMode = "sandbox" | "live";

function payfastEncode(value: string) {
  return encodeURIComponent(value.trim())
    .replace(/%20/g, "+")
    .replace(/[!'()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
}

export function payfastConfig() {
  const merchantId = process.env.PAYFAST_MERCHANT_ID?.trim() ?? "";
  const merchantKey = process.env.PAYFAST_MERCHANT_KEY?.trim() ?? "";
  const passphrase = process.env.PAYFAST_PASSPHRASE?.trim() ?? "";
  const mode: PayfastMode = process.env.PAYFAST_MODE === "live" ? "live" : "sandbox";
  return {
    merchantId,
    merchantKey,
    passphrase,
    mode,
    configured: Boolean(merchantId && merchantKey),
  };
}

export function payfastProcessUrl(mode: PayfastMode) {
  return mode === "live"
    ? "https://www.payfast.co.za/eng/process"
    : "https://sandbox.payfast.co.za/eng/process";
}

export function payfastValidateUrl(mode: PayfastMode) {
  return mode === "live"
    ? "https://www.payfast.co.za/eng/query/validate"
    : "https://sandbox.payfast.co.za/eng/query/validate";
}

export function payfastSignature(fields: Array<[string, string]>, passphrase: string) {
  const parts = fields
    .filter(([, value]) => value.trim() !== "")
    .map(([key, value]) => `${key}=${payfastEncode(value)}`);
  if (passphrase) {
    parts.push(`passphrase=${payfastEncode(passphrase)}`);
  }
  return createHash("md5").update(parts.join("&")).digest("hex");
}

export function signaturesMatch(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  if (a.length !== b.length) {
    return false;
  }
  return timingSafeEqual(a, b);
}

export function buildPayfastFields({
  registrationId,
  sessionId,
  amountCents,
  itemName,
  name,
  email,
}: {
  registrationId: string;
  sessionId: string;
  amountCents: number;
  itemName: string;
  name: string;
  email: string;
}) {
  const config = payfastConfig();
  const origin = publicSiteUrl() ?? "http://localhost:3000";
  const firstName = name.trim().split(/\s+/)[0] ?? name;
  const fields: Array<[string, string]> = [
    ["merchant_id", config.merchantId],
    ["merchant_key", config.merchantKey],
    ["return_url", `${origin}/schedule/${sessionId}/return?registration=${registrationId}`],
    ["cancel_url", `${origin}/schedule/${sessionId}`],
    ["notify_url", `${origin}/api/payfast/notify`],
    ["name_first", firstName.slice(0, 100)],
    ["email_address", email],
    ["m_payment_id", registrationId],
    ["amount", centsToPayfastAmount(amountCents)],
    ["item_name", itemName.slice(0, 100)],
  ];
  const signature = payfastSignature(fields, config.passphrase);
  return { fields: [...fields, ["signature", signature] as [string, string]], mode: config.mode };
}
