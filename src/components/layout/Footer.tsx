import Link from "next/link";
import { contactInfo, site } from "@/lib/data";

const columns = [
  {
    title: "Training",
    links: [
      { label: "Courses", href: "/courses" },
      { label: "Learning paths", href: "/learning-paths" },
      { label: "Cloud platforms", href: "/platforms" },
      { label: "AI & data", href: "/ai-data" },
    ],
  },
  {
    title: "Academy",
    links: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Enterprise training", href: "/contact" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Login", href: "/login" },
      { label: "Get started", href: "/register" },
      { label: "Student dashboard", href: "/student/dashboard" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="cloud-footer">
      <div className="container cloud-footer-grid">
        <div>
          <p className="cloud-footer-brand">{site.name}</p>
          <p>{site.tagline}</p>
          <p>
            {contactInfo.address}
            <br />
            <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}>{contactInfo.phone}</a>
            <br />
            <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2>{column.title}</h2>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container cloud-footer-base">
        <p>
          © {new Date().getFullYear()} {site.name}. Course completion does not by
          itself award a vendor certification.
        </p>
      </div>
    </footer>
  );
}
