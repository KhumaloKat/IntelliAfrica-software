"use client";

import { usePathname } from "next/navigation";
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
      <Header user={user} />
      {children}
    </>
  );
}
