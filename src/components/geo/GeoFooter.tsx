import Link from "next/link";
import { contactInfo, site } from "@/lib/data";
import { geo, navItems } from "@/lib/geoelevate";

export function GeoFooter() {
  return (
    <footer className="ge-footer">
      <div className="container">
        <div className="ge-footer-grid">
          <Link href="/" className="ge-footer-brand">
            <img src="/intelliafrica-logo.png" alt="" />
            <span>
              <strong>{site.name}</strong>
              <small>{geo.line}</small>
            </span>
          </Link>
          <nav aria-label="Footer">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="ge-footer-tagline">
            A spatially enabled South Africa
            <br />
            through people, technology and partnerships.
          </p>
        </div>
        <p className="ge-footer-legal">
          © {new Date().getFullYear()} {geo.legalName}. {contactInfo.address}.
          Esri and ArcGIS are trademarks of Esri.
        </p>
      </div>
    </footer>
  );
}
