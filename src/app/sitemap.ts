import type { MetadataRoute } from "next";
import { academies, programmes } from "@/lib/institute-catalogue";
import { metadataBaseUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = metadataBaseUrl();
  const paths = [
    "/",
    "/about",
    "/training",
    "/certifications",
    "/consulting",
    "/corporate-training",
    "/executive-education",
    "/industries",
    "/partners",
    "/schedule",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
    "/refunds",
    "/accessibility",
    "/cookies",
    "/verify",
    ...academies.map((academy) => `/training/${academy.slug}`),
    ...programmes.map((programme) => `/courses/${programme.slug}`),
  ];

  return paths.map((path) => ({
    url: `${origin}${path}`,
    lastModified: new Date(),
  }));
}
