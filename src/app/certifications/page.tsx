import type { Metadata } from "next";
import { CertificationListing } from "@/components/institute/CertificationListing";
import { InstituteFooter } from "@/components/institute/InstituteFooter";

export const metadata: Metadata = {
  title: "Professional Certification Preparation",
  description:
    "Browse programmes and pathways for PMP, PRINCE2, Scrum, ITIL, COBIT, Sage and other qualifications.",
  alternates: { canonical: "/certifications" },
};

export default function CertificationsPage() {
  return (
    <div className="ia-public">
      <CertificationListing />
      <InstituteFooter />
    </div>
  );
}
