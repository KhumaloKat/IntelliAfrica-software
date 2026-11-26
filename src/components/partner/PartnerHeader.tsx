"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { logoutAction } from "@/lib/auth/actions";
import type { HeaderUser } from "@/components/layout/Header";
import { partnerItemActive, partnerNav, type PartnerNavItem } from "@/lib/partner-nav";

const COLLAPSE = 1180;

function workspaceHref(user: HeaderUser) {
  if (!user) {
    return "/login";
  }
  if (user.role === "ADMIN") {
    return "/admin/dashboard";
  }
  if (user.role === "INSTRUCTOR") {
    return "/instructor";
  }
  if (user.role === "EMPLOYER") {
    return "/employer";
  }
  return "/student/dashboard";
}

function workspaceLabel(user: HeaderUser) {
  if (!user || user.role === "STUDENT") {
    return "Learner portal";
  }
  if (user.role === "ADMIN") {
    return "Admin";
  }
  if (user.role === "INSTRUCTOR") {
    return "Instructor";
  }
  return "Employer";
}

export function PartnerHeader({ user }: { user: HeaderUser }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState<string | null>(null);

  useEffect(() => {
    setOpen(false);
    setSubmenu(null);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setSubmenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onParentClick = (event: MouseEvent<HTMLAnchorElement>, item: PartnerNavItem) => {
    if (!item.children || window.innerWidth > COLLAPSE) {
      setOpen(false);
      return;
    }
    event.preventDefault();
    setSubmenu((current) => (current === item.label ? null : item.label));
  };

  return (
    <header className={`px-header${open ? " is-open" : ""}`}>
      <div className="px-wrap px-header-bar">
        <Link href="/" className="px-logo" onClick={() => setOpen(false)}>
          <img src="/intelliafrica-logo.png" alt="" />
          <span>IntelliAfrica</span>
        </Link>

        <nav className="px-nav" aria-label="Primary">
          <ul>
            {partnerNav.map((item) => {
              const active = partnerItemActive(item, pathname);
              const expanded = submenu === item.label;
              return (
                <li key={item.label} className={item.children ? "has-sub" : undefined}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    aria-expanded={item.children ? expanded : undefined}
                    className={active ? "is-active" : undefined}
                    onClick={(event) => onParentClick(event, item)}
                  >
                    {item.label}
                    {item.children ? <span className="px-caret" aria-hidden="true" /> : null}
                  </Link>
                  {item.children ? (
                    <div className={`px-panel${expanded ? " is-open" : ""}`}>
                      {item.children.map((child) => (
                        <Link key={child.label} href={child.href} onClick={() => setOpen(false)}>
                          <span>{child.label}</span>
                          {child.note ? <small>{child.note}</small> : null}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
          <Link
            href="/contact"
            className={`px-contact${pathname === "/contact" ? " is-active" : ""}`}
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>
          <Link href={workspaceHref(user)} className="px-portal px-portal-menu" onClick={() => setOpen(false)}>
            {workspaceLabel(user)}
          </Link>
        </nav>

        <div className="px-header-actions">
          {user ? (
            <form action={logoutAction}>
              <button type="submit">Sign out</button>
            </form>
          ) : null}
          <Link href={workspaceHref(user)} className="px-portal" onClick={() => setOpen(false)}>
            {workspaceLabel(user)}
          </Link>
          <button
            type="button"
            className="px-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
