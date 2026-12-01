"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/lib/auth/actions";

const nav = [
  { href: "/student/dashboard", label: "Home", match: (path: string) => path === "/student/dashboard" },
  { href: "/student/account", label: "Account", match: (path: string) => path.startsWith("/student/account") },
];

export function LearnerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="lp-app">
      <a className="ia-skip" href="#learner-main">
        Skip to content
      </a>
      <header className="lp-top">
        <Link href="/student/dashboard" className="lp-brand">
          <img src="/intelliafrica-logo.png" alt="" />
          <span>IntelliAfrica</span>
        </Link>
        <p className="lp-top-label">Learner portal</p>
        <div className="lp-top-actions">
          <Link href="/learners">Browse programmes</Link>
          <form action={logoutAction}>
            <button type="submit">Sign out</button>
          </form>
        </div>
      </header>
      <div className="lp-shell">
        <nav className="lp-side" aria-label="Learner">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.match(pathname) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          {pathname.startsWith("/student/courses") ? (
            <Link href="/student/dashboard">Back to home</Link>
          ) : null}
        </nav>
        <div className="lp-content" id="learner-main">
          {children}
        </div>
      </div>
    </div>
  );
}
