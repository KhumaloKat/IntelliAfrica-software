/**
 * Resolve media URLs for lesson playback.
 * Supports local public paths and absolute Cloudinary / CDN URLs.
 */

export function resolveMediaUrl(url: string | null | undefined): string | null {
  if (!url) {
    return null;
  }

  const trimmed = url.trim();
  if (!trimmed) {
    return null;
  }

  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith("//")) {
    return trimmed;
  }

  if (!trimmed.startsWith("/")) {
    return trimmed;
  }

  return trimmed
    .split("/")
    .map((segment, index) => {
      if (index === 0) {
        return "";
      }
      try {
        return encodeURIComponent(decodeURIComponent(segment));
      } catch {
        return encodeURIComponent(segment);
      }
    })
    .join("/");
}

export function resolveVideoPlaybackUrl(
  videoUrl: string | null | undefined,
): string | null {
  return resolveMediaUrl(videoUrl);
}

export function isCloudinaryUrl(url: string | null | undefined): boolean {
  if (!url) {
    return false;
  }
  return /res\.cloudinary\.com\//i.test(url);
}

/**
 * Build a Cloudinary image URL for a single PDF page.
 * Accepts image/upload or raw/upload delivery URLs.
 * @see https://cloudinary.com/documentation/pdf_and_powerpoint_delivery
 */
export function buildCloudinaryPdfPageUrl(
  pdfUrl: string,
  page: number,
): string | null {
  const resolved = resolveMediaUrl(pdfUrl);
  if (!resolved || page < 1) {
    return null;
  }

  if (!isCloudinaryUrl(resolved)) {
    return null;
  }

  // Page rendering requires the image delivery type.
  const url = resolved.replace(/\/(raw|video)\/upload\//i, "/image/upload/");

  if (!/\/image\/upload\//i.test(url)) {
    return null;
  }

  if (/\/upload\/[^?\s]*pg_\d+/i.test(url)) {
    return url.replace(/pg_\d+/i, `pg_${page}`);
  }

  return url.replace(
    /\/image\/upload\//i,
    `/image/upload/pg_${page},f_auto,q_auto,w_1600/`,
  );
}
