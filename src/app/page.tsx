import type { Metadata } from "next";
import { InstituteHome } from "@/components/institute/InstituteHome";
import { JsonLd } from "@/components/seo/JsonLd";
import { contactInfo } from "@/lib/data";
import { publicSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: {
    absolute: "AI & Project Management Training and Consulting | IntelliAfrica",
  },
  description:
    "Business-focused AI, project management, IT governance, executive learning and enterprise consulting.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const origin = publicSiteUrl();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "IntelliAfrica",
          ...(origin ? { url: origin } : {}),
          email: contactInfo.email,
          telephone: contactInfo.phone,
          description:
            "Business-focused AI, project management, IT governance, executive learning and enterprise consulting.",
        }}
      />
      <InstituteHome />
    </>
  );
}
