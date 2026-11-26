import type { MetadataRoute } from "next";
import { academyProgrammes } from "@/lib/academy-programmes";
import { caseStudies } from "@/lib/case-studies";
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
    "/software-development",
    "/corporate-training",
    "/executive-education",
    "/industries",
    "/partners",
    "/schedule",
    "/contact",
    "/insights",
    "/privacy",
    "/terms",
    "/refunds",
    "/accessibility",
    "/cookies",
    "/verify",
    "/case-studies",
    ...caseStudies.map((study) => `/case-studies/${study.slug}`),
    ...academyProgrammes.map((programme) => `/training/${programme.slug}`),
    ...academies.map((academy) => `/training/${academy.slug}`),
    ...programmes.map((programme) => `/courses/${programme.slug}`),
  ];

  return paths.map((path) => ({
    url: `${origin}${path}`,
    lastModified: new Date(),
  }));
}
