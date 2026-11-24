import "server-only";

import {
  isContactEmailConfigured,
  isResendConfigured,
  missingContactEmailConfig,
  missingResendConfig,
} from "@/lib/email/resend";

export function missingOtpEmailConfig() {
  return missingResendConfig();
}

export function isOtpEmailConfigured() {
  return isResendConfigured();
}

export function missingTrainingAlertConfig() {
  return missingContactEmailConfig();
}

export function isTrainingAlertConfigured() {
  return isContactEmailConfigured();
}

export function isQuoteEmailConfigured() {
  return isResendConfigured();
}
