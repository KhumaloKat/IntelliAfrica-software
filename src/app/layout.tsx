import type { Metadata } from "next";
import { auth } from "@/auth";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { site } from "@/lib/data";
import { metadataBaseUrl } from "@/lib/site-url";
import "@/styles/next-adaptations.css";
import "@/styles/brand.css";
import "@/styles/cloud.css";
import "@/styles/vendor-platforms.css";
import "@/styles/forms.css";
import "@/styles/institute.css";
import "@/styles/partner.css";
import "@/styles/showcase.css";

export const metadata: Metadata = {
  metadataBase: new URL(metadataBaseUrl()),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    siteName: site.name,
    type: "website",
  },
  icons: {
    icon: [{ url: "/intelliafrica-logo.png", type: "image/png" }],
    shortcut: "/intelliafrica-logo.png",
    apple: "/intelliafrica-logo.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  const user = session?.user?.role
    ? {
        name: session.user.name ?? "",
        role: session.user.role,
      }
    : null;

  return (
    <html lang="en" style={{ colorScheme: "light dark" }}>
      <head>
        <link rel="icon" href="/intelliafrica-logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/intelliafrica-logo.png" />
        <link
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Poppins:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        <link href="/assets/css/bootstrap.min.css" rel="stylesheet" />
        <link href="/assets/css/fontawesome.css" rel="stylesheet" />
        <link href="/assets/css/templatemo-edu-meeting.css" rel="stylesheet" />
        <link href="/assets/css/owl.css" rel="stylesheet" />
      </head>
      <body className="ia-site">
        <SiteChrome user={user}>{children}</SiteChrome>
      </body>
    </html>
  );
}
