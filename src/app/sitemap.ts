import type { MetadataRoute } from "next";
import { academyProgrammes } from "@/lib/academy-programmes";
import { academies, programmes } from "@/lib/institute-catalogue";
import { metadataBaseUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = metadataBaseUrl();
  const paths = [
    "/",
    "/about",
    "/training",
    "/learners",
    "/certifications",
    "/consulting",
    "/corporate-training",
    "/executive-education",
    "/industries",
    "/partners",
    "/schedule",
    "/contact",
    "/privacy",
    "/terms",
    "/refunds",
    "/accessibility",
    "/cookies",
    "/verify",
    ...academyProgrammes.map((programme) => `/training/${programme.slug}`),
    ...academies.map((academy) => `/training/${academy.slug}`),
    ...programmes.map((programme) => `/courses/${programme.slug}`),
  ];

  return paths.map((path) => ({
    url: `${origin}${path}`,
    lastModified: new Date(),
  }));
}
