import type { Metadata } from "next";
import { InstituteFooter } from "@/components/institute/InstituteFooter";
import { AcademyCatalogue } from "@/components/partner/AcademyCatalogue";

export const metadata: Metadata = {
  title: "Academy",
  description:
    "Software and AI programmes from IntelliAfrica. Each programme states whether it awards an IntelliAfrica certificate, includes vendor-exam preparation, or a QCTO pathway.",
  alternates: { canonical: "/training" },
};

export default function TrainingPage() {
  return (
    <>
      <AcademyCatalogue />
      <InstituteFooter />
    </>
  );
}
