export function publicSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) {
    return null;
  }
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

export function metadataBaseUrl() {
  return publicSiteUrl() ?? "http://localhost:3000";
}
