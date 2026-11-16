import Link from "next/link";
import { institute } from "@/lib/institute";

export function InstituteFooter() {
  return (
    <footer className="ia-footer">
      <div className="container ia-footer-grid">
        <div>
          <strong>{institute.name}</strong>
          <p>{institute.descriptor}</p>
          <p>{institute.tagline}</p>
        </div>
        <nav aria-label="Training">
          <p>Training</p>
          <Link href="/training">Catalogue</Link>
          <Link href="/certifications">Certifications</Link>
          <Link href="/schedule">Schedule</Link>
          <Link href="/verify">Verify a record</Link>
        </nav>
        <nav aria-label="Services">
          <p>Services</p>
          <Link href="/consulting">Consulting</Link>
          <Link href="/corporate-training">Corporate</Link>
          <Link href="/executive-education">Executive</Link>
          <Link href="/industries">Industries</Link>
        </nav>
        <nav aria-label="Organisation">
          <p>Organisation</p>
          <Link href="/about">About</Link>
          <Link href="/insights">Resources</Link>
          <Link href="/partners">Partners</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <nav aria-label="Policies">
          <p>Policies</p>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/refunds">Refunds</Link>
          <Link href="/accessibility">Accessibility</Link>
          <Link href="/cookies">Cookies</Link>
        </nav>
      </div>
      <div className="container ia-footer-base">
        <p>
          © {new Date().getFullYear()} {institute.name}. Partner marks, prices, course dates and
          accreditation statements are published only after they are confirmed.
        </p>
      </div>
    </footer>
  );
}
