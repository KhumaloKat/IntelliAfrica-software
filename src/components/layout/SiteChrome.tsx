"use client";

import { usePathname } from "next/navigation";
import { CookieNotice } from "@/components/institute/CookieNotice";
import type { HeaderUser } from "@/components/layout/Header";
import { ThemeSync } from "@/components/layout/ThemeSync";
import { PartnerHeader } from "@/components/partner/PartnerHeader";

export function SiteChrome({
  user,
  children,
}: {
  user: HeaderUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isWorkspace = pathname.startsWith("/admin") || pathname.startsWith("/student");

  if (isWorkspace) {
    return (
      <>
        <ThemeSync />
        {children}
      </>
    );
  }

  return (
    <>
      <ThemeSync />
      <a className="ia-skip" href="#main">
        Skip to content
      </a>
      <PartnerHeader user={user} />
      <main id="main">{children}</main>
      <CookieNotice />
    </>
  );
}
