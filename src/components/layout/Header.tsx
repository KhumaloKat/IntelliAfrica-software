"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { logoutAction } from "@/lib/auth/actions";
import { site } from "@/lib/data";

export type HeaderUser = {
  name: string;
  role: "STUDENT" | "ADMIN";
} | null;

type NavItem = {
  label: string;
  href: string;
  id?: string;
  children?: { label: string; href: string; id?: string }[];
};

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Learning Paths", href: "/learning-paths" },
  {
    label: "Cloud Platforms",
    href: "/platforms",
    children: [
      { label: "All platforms", href: "/platforms" },
      { label: "AWS", href: "/courses?platform=AWS" },
      { label: "Azure", href: "/courses?platform=Azure" },
      { label: "Google Cloud", href: "/courses?platform=Google%20Cloud" },
    ],
  },
  { label: "AI & Data", href: "/ai-data" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export function Header({ user }: { user: HeaderUser }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [sticky, setSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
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
      const headerText = document.querySelector(".header-text") as HTMLElement | null;
      const header = document.querySelector("header") as HTMLElement | null;
      const box = headerText?.offsetHeight ?? 0;
      const headerHeight = header?.offsetHeight ?? 0;
      setSticky(window.scrollY >= box - headerHeight);

      if (!isHome) {
        return;
      }

      const scrollPos = window.scrollY + 80;
      let current = "top";
      for (const id of ["top", "platforms", "ai-data", "courses"] as const) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 767) {
        setMobileOpen(false);
        setOpenSub(null);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const scrollToHash = (hash: string) => {
    const target = document.querySelector(hash) as HTMLElement | null;
    if (!target) {
      return;
    }
    if (window.innerWidth < 991) {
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
    if (item.href === "/courses" || item.label === "Courses") {
      return pathname.startsWith("/courses");
    }
    if (item.href === "/learning-paths") {
      return pathname.startsWith("/learning-paths");
    }
    if (item.href === "/platforms" || item.label === "Cloud Platforms") {
      return pathname.startsWith("/platforms");
    }
    if (item.href === "/ai-data") {
      return pathname.startsWith("/ai-data");
    }
    if (
      (item.href === "/about" || item.label === "About") &&
      (pathname === "/about" || pathname.startsWith("/team"))
    ) {
      return true;
    }
    if (item.href === "/contact" && pathname === "/contact") {
      return true;
    }
    return pathname === item.href;
  };

  const headerClass = `header-area header-sticky${sticky ? " background-header" : ""}`;

  return (
    <header className={headerClass}>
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
                <span>{site.name}</span>
              </Link>
              <ul className={`nav${mobileOpen ? " is-open" : ""}`}>
                {navItems.map((item) =>
                  item.children ? (
                    <li
                      key={item.label}
                      className={`has-sub${openSub === item.label ? " is-open-sub" : ""}`}
                    >
                      <a
                        href={item.href}
                        className={isActive(item) ? "active" : undefined}
                        aria-haspopup="true"
                        aria-expanded={openSub === item.label}
                        onClick={(event) => {
                          if (window.innerWidth < 768) {
                            event.preventDefault();
                            setOpenSub((current) =>
                              current === item.label ? null : item.label,
                            );
                            return;
                          }
                          closeMobile();
                        }}
                      >
                        {item.label}
                      </a>
                      <ul className="sub-menu">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            {isHome && child.id ? (
                              <a
                                href={`#${child.id}`}
                                className={
                                  activeSection === child.id ? "active" : undefined
                                }
                                onClick={(event) => {
                                  event.preventDefault();
                                  scrollToHash(`#${child.id}`);
                                  setActiveSection(child.id ?? "top");
                                  closeMobile();
                                }}
                              >
                                {child.label}
                              </a>
                            ) : (
                              <Link
                                href={child.href}
                                className={
                                  pathname === child.href ||
                                  (child.href === "/courses" &&
                                    pathname.startsWith("/courses"))
                                    ? "active"
                                    : undefined
                                }
                                onClick={closeMobile}
                              >
                                {child.label}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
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
                            setActiveSection(item.id ?? "top");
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
                  <>
                    <li className="login-item">
                      <Link href="/login" onClick={closeMobile}>
                        Login
                      </Link>
                    </li>
                    <li className="nav-cta">
                      <Link href="/register" onClick={closeMobile}>
                        Get Started
                      </Link>
                    </li>
                  </>
                )}
              </ul>
              <a
                className={`menu-trigger${mobileOpen ? " active" : ""}`}
                onClick={() => setMobileOpen((open) => !open)}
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
