import type { MetadataRoute } from "next";
import { metadataBaseUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/student", "/instructor", "/employer", "/api"],
    },
    sitemap: `${metadataBaseUrl()}/sitemap.xml`,
  };
}
