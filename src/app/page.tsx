import type { Metadata } from "next";
import { PartnerHome } from "@/components/partner/PartnerHome";
import { JsonLd } from "@/components/seo/JsonLd";
import { publicSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: {
    absolute: "IntelliAfrica | Training, software and consulting",
  },
  description:
    "Practical training and end-to-end digital delivery. Academy programmes, software engineering and technology consulting.",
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
          description:
            "Practical training and end-to-end digital delivery. Academy programmes, software engineering and technology consulting.",
        }}
      />
      <PartnerHome />
    </>
  );
}
