import type { Metadata } from "next";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { CaseStudyList } from "@/components/partner/CaseStudyList";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Illustrative concepts for software, consulting and academy work. Client names and project evidence are published only after the client approves them.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudyList />
      <InstituteFooter />
    </>
  );
}
