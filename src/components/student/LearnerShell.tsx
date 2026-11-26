"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const sections = [
  { href: "/student/dashboard#programme", label: "Programme" },
  { href: "/student/dashboard#modules", label: "Modules" },
  { href: "/student/dashboard#assessments", label: "Assessments" },
  { href: "/student/dashboard#certificate", label: "Certificate" },
  { href: "/student/dashboard#capstone", label: "Capstone" },
  { href: "/student/dashboard#calendar", label: "Calendar" },
  { href: "/student/dashboard#week", label: "Weekly plan" },
  { href: "/student/dashboard#mentor", label: "Mentor feedback" },
];

export function LearnerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const demo = useSearchParams().get("demo") === "1";
  const onDashboard = pathname === "/student/dashboard";

  return (
    <div className="lp-shell">
      <nav className="lp-side" aria-label="Learner">
        <p className="lp-side-kicker">Learner portal</p>
        <Link href="/student/dashboard" aria-current={onDashboard && !demo ? "page" : undefined}>
          Overview
        </Link>
        {sections.map((item) => {
          const [path, hash] = item.href.split("#");
          const href = `${path}${demo ? "?demo=1" : ""}${hash ? `#${hash}` : ""}`;
          return (
            <Link key={item.href} href={href}>
              {item.label}
            </Link>
          );
        })}
        <Link href="/student/account" aria-current={pathname.startsWith("/student/account") ? "page" : undefined}>
          Account
        </Link>
        <Link className="lp-side-demo" href={demo ? "/student/dashboard" : "/student/dashboard?demo=1"}>
          {demo ? "My record" : "Sample layout"}
        </Link>
      </nav>
      <div className="lp-content">{children}</div>
    </div>
  );
}
