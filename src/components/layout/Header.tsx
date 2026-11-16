"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { logoutAction } from "@/lib/auth/actions";
import { site } from "@/lib/data";
import { institute, primaryNav } from "@/lib/institute";

export type HeaderUser = {
  name: string;
  role: "STUDENT" | "ADMIN" | "INSTRUCTOR" | "EMPLOYER";
} | null;

type NavChild = { label: string; href: string; note?: string };

type NavItem = {
  label: string;
  href: string;
  id?: string;
  image?: string;
  children?: NavChild[];
};

const NAV_COLLAPSE = 1200;

const NAV_ITEMS: NavItem[] = primaryNav.map((item) => ({
  label: item.label,
  href: item.href,
}));

export function Header({ user }: { user: HeaderUser }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [sticky, setSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navPath, setNavPath] = useState(pathname);
  const [openSub, setOpenSub] = useState<string | null>(null);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setOpenSub(null);
  }, []);

  if (navPath !== pathname) {
    setNavPath(pathname);
    setMobileOpen(false);
    setOpenSub(null);
  }

  useEffect(() => {
    const onScroll = () => {
      const subHeader = document.querySelector(".sub-header") as HTMLElement | null;
      const subHeight = subHeader?.offsetHeight ?? 0;
      const subBottom = subHeader
        ? Math.max(0, Math.round(subHeader.getBoundingClientRect().bottom))
        : 0;
      document.documentElement.style.setProperty("--ia-sub-header-height", `${subHeight}px`);
      document.documentElement.style.setProperty("--ia-sticky-top", `${subBottom}px`);

      const headerText = document.querySelector(".header-text") as HTMLElement | null;
      const header = document.querySelector("header") as HTMLElement | null;
      const box = headerText?.offsetHeight ?? 0;
      const headerHeight = header?.offsetHeight ?? 0;
      setSticky(window.scrollY >= Math.max(box - headerHeight, subHeight));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= NAV_COLLAPSE) {
        setMobileOpen(false);
        setOpenSub(null);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobile();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen, closeMobile]);

  const scrollToHash = (hash: string) => {
    const target = document.querySelector(hash) as HTMLElement | null;
    if (!target) {
      return;
    }
    if (window.innerWidth < NAV_COLLAPSE) {
      closeMobile();
    }
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const isStudentLms =
    Boolean(user?.role === "STUDENT" && pathname.startsWith("/student"));
  const courseMatch = pathname.match(/^\/student\/courses\/([^/]+)/);
  const currentCourseSlug = courseMatch?.[1];

  const lmsItems: NavItem[] = [
    { label: "Dashboard", href: "/student/dashboard" },
    { label: "My Courses", href: "/student/dashboard#my-courses" },
    ...(currentCourseSlug
      ? [
          {
            label: "Current Course",
            href: `/student/courses/${currentCourseSlug}`,
          },
        ]
      : []),
    { label: "Account", href: "/student/account" },
    { label: "Home", href: "/" },
  ];

  const navItems = isStudentLms ? lmsItems : NAV_ITEMS;

  const isActive = (item: NavItem) => {
    if (isStudentLms) {
      if (item.href === "/student/account") {
        return pathname === "/student/account";
      }
      if (item.href === "/student/dashboard") {
        return pathname === "/student/dashboard";
      }
      if (currentCourseSlug && item.href === `/student/courses/${currentCourseSlug}`) {
        return pathname.startsWith(`/student/courses/${currentCourseSlug}`);
      }
      return false;
    }
    if (item.href === "/") {
      return pathname === "/";
    }
    if (item.href !== "/" && pathname.startsWith(item.href)) {
      return true;
    }
    return pathname === item.href;
  };

  const headerClass = `header-area header-sticky ge-header${sticky ? " background-header" : ""}`;

  const learningHref =
    user?.role === "STUDENT" ? "/student/dashboard" : "/login?callbackUrl=/student/dashboard";

  return (
    <header className={headerClass}>
      {isStudentLms ? null : (
        <div className="ia-utility">
          <div className="container">
            <Link href="/schedule" onClick={closeMobile}>
              Schedule
            </Link>
            <Link href={learningHref} onClick={closeMobile}>
              My Learning
            </Link>
          </div>
        </div>
      )}
      <div className="container">
        <div className="row">
          <div className="col-12">
            <nav className="main-nav">
              <Link
                href="/"
                className="logo"
                onClick={closeMobile}
              >
                <img src="/intelliafrica-logo.png" alt="" />
                <span>
                  {site.shortName}
                  <small>{institute.tagline}</small>
                </span>
              </Link>
              <ul className={`nav${mobileOpen ? " is-open" : ""}`}>
                {navItems.map((item) =>
                  item.children ? (
                    <li
                      key={item.label}
                      className={`has-sub ia-mega${openSub === item.label ? " is-open-sub" : ""}`}
                      onMouseEnter={() => {
                        if (window.innerWidth >= 992) {
                          setOpenSub(item.label);
                        }
                      }}
                      onMouseLeave={() => {
                        if (window.innerWidth >= 992) {
                          setOpenSub(null);
                        }
                      }}
                    >
                      <a
                        href={item.href}
                        className={isActive(item) ? "active" : undefined}
                        aria-haspopup="true"
                        aria-expanded={openSub === item.label}
                        onClick={(event) => {
                          if (window.innerWidth < 992) {
                            event.preventDefault();
                            setOpenSub((current) =>
                              current === item.label ? null : item.label,
                            );
                          } else {
                            closeMobile();
                          }
                        }}
                      >
                        {item.label}
                        <span className="ia-chevron" aria-hidden="true" />
                      </a>
                      <div className="ia-mega-panel">
                        <Link href={item.href} className="ia-mega-side" onClick={closeMobile}>
                          {item.image ? <img src={item.image} alt="" /> : null}
                          <strong>{item.label}</strong>
                        </Link>
                        <ul>
                          {item.children.map((child) => (
                            <li key={`${child.href}-${child.label}`}>
                              <Link href={child.href} onClick={closeMobile}>
                                <span>{child.label}</span>
                                {child.note ? <small>{child.note}</small> : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ) : (
                    <li key={item.label}>
                      {!isStudentLms && isHome && item.id ? (
                        <a
                          href={`#${item.id}`}
                          className={isActive(item) ? "active" : undefined}
                          onClick={(event) => {
                            event.preventDefault();
                            scrollToHash(`#${item.id}`);
                          }}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className={isActive(item) ? "active" : undefined}
                          onClick={closeMobile}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ),
                )}
                {user?.role === "STUDENT" && !isStudentLms ? (
                  <li className="login-item">
                    <Link
                      href="/student/dashboard"
                      className={pathname.startsWith("/student") ? "active" : undefined}
                      onClick={closeMobile}
                    >
                      Dashboard
                    </Link>
                  </li>
                ) : null}
                {user?.role === "ADMIN" ? (
                  <li className="login-item">
                    <Link
                      href="/admin/dashboard"
                      className={pathname.startsWith("/admin") ? "active" : undefined}
                      onClick={closeMobile}
                    >
                      Admin
                    </Link>
                  </li>
                ) : null}
                {user ? (
                  <li className="logout-item">
                    <form action={logoutAction}>
                      <button type="submit">Logout</button>
                    </form>
                  </li>
                ) : (
                  <li className="login-item">
                    <Link href="/login" onClick={closeMobile}>
                      Login
                    </Link>
                  </li>
                )}
                {isStudentLms ? null : (
                  <li className="nav-cta">
                    <Link href="/contact" onClick={closeMobile}>
                      Contact
                    </Link>
                  </li>
                )}
              </ul>
              <Link href="/training" className="ia-search-link" aria-label="Search the catalogue" onClick={closeMobile}>
                <i className="fa fa-search" aria-hidden="true" />
              </Link>
              <a
                className={`menu-trigger${mobileOpen ? " active" : ""}`}
                role="button"
                tabIndex={0}
                aria-label="Menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((open) => !open)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setMobileOpen((open) => !open);
                  }
                }}
              >
                <span>Menu</span>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
