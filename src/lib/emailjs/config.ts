export function getEmailJsPublicConfig() {
  return {
    serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "",
    templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "",
    publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "",
    quoteTemplateId: process.env.NEXT_PUBLIC_EMAILJS_QUOTE_TEMPLATE_ID ?? "",
  };
}

export function isEmailJsConfigured() {
  const config = getEmailJsPublicConfig();
  return Boolean(config.serviceId && config.templateId && config.publicKey);
}

export function isQuoteEmailConfigured() {
  const config = getEmailJsPublicConfig();
  return Boolean(config.serviceId && config.quoteTemplateId && config.publicKey);
}
