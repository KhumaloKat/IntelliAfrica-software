export {
  isOtpEmailConfigured,
  isQuoteEmailConfigured,
  isTrainingAlertConfigured,
  missingOtpEmailConfig,
  missingTrainingAlertConfig,
} from "@/lib/email/config";
export {
  sendPasswordResetOtp,
  sendVerificationOtp,
} from "@/lib/email/otp-mail";
export {
  isContactEmailConfigured,
  isResendConfigured,
  sendContactEmail,
  sendPlainEmail,
  sendQuoteEmail,
  sendTrainingRequestAlert,
} from "@/lib/email/resend";
