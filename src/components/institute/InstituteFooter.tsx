import Link from "next/link";

const columns = [
  {
    label: "Services",
    links: [
      { label: "Academy", href: "/training" },
      { label: "Software development", href: "/software-development" },
      { label: "Consulting", href: "/consulting" },
      { label: "Organisations", href: "/corporate-training" },
    ],
  },
  {
    label: "Academy",
    links: [
      { label: "Programmes", href: "/training" },
      { label: "Certifications", href: "/certifications" },
      { label: "Schedule", href: "/schedule" },
      { label: "Verify a record", href: "/verify" },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Industries", href: "/industries" },
      { label: "Insights", href: "/insights" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Contact", href: "/contact" },
      { label: "Learner portal", href: "/login" },
    ],
  },
  {
    label: "Policies",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Refunds", href: "/refunds" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Cookies", href: "/cookies" },
    ],
  },
] as const;

export function InstituteFooter() {
  return (
    <footer className="px-footer">
      <div className="px-wrap px-footer-grid">
        <div className="px-footer-brand">
          <Link href="/" className="px-logo">
            <img src="/intelliafrica-logo.png" alt="" />
            <span>IntelliAfrica</span>
          </Link>
          <p>Practical training, software delivery and technology consulting for organisations.</p>
        </div>
        {columns.map((column) => (
          <nav key={column.label} aria-label={column.label}>
            <p>{column.label}</p>
            {column.links.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="px-wrap px-footer-base">
        <p>
          © {new Date().getFullYear()} IntelliAfrica. Partner marks, prices, course dates and accreditation
          statements are published only after they are confirmed.
        </p>
      </div>
    </footer>
  );
}
