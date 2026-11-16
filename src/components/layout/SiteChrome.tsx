"use client";

import { usePathname } from "next/navigation";
import { CookieNotice } from "@/components/institute/CookieNotice";
import { Header, type HeaderUser } from "@/components/layout/Header";
import { ThemeSync } from "@/components/layout/ThemeSync";

export function SiteChrome({
  user,
  children,
}: {
  user: HeaderUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return (<><ThemeSync />{children}</>);
  }

  return (
    <>
      <ThemeSync />
      <a className="ia-skip" href="#main">
        Skip to content
      </a>
      <Header user={user} />
      <main id="main">{children}</main>
      <CookieNotice />
    </>
  );
}
