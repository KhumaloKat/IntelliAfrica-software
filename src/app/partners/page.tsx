import type { Metadata } from "next";
import Link from "next/link";
import { InstitutePage } from "@/components/institute/InstitutePage";
import "@/styles/institute-pages.css";

export const metadata: Metadata = {
  title: "Partners",
  description: "Partnership enquiries for certification bodies, institutions and enterprise software vendors.",
  alternates: { canonical: "/partners" },
};

export default function PartnersPage() {
  return (
    <InstitutePage
      eyebrow="Partners"
      title="Developing trusted industry relationships"
      lead="A partnership enquiry is sent from the contact page. Logos and partner claims are shown only with written permission, a relationship type and an expiry date."
    >
      <section className="ia-section">
        <div className="container ia-partner-note">
          <h2>Before a name appears on the site</h2>
          <ul>
            <li>The organisation name</li>
            <li>The relationship type</li>
            <li>Written permission to use a name or mark</li>
            <li>An expiry date for that approval</li>
          </ul>
          <p>An enquiry alone does not create a partnership, an authorisation, or a logo on this site.</p>
          <Link className="ia-btn" href="/contact?type=PARTNERSHIP&from=/partners">
            Send a partnership enquiry
          </Link>
        </div>
      </section>
    </InstitutePage>
  );
}
