import type { Metadata } from "next";
import { ExecutiveLanding } from "@/components/institute/ExecutiveLanding";

export const metadata: Metadata = {
  title: "Executive Education",
  description: "Practical learning for boards, directors, CIOs, CTOs and project sponsors.",
  alternates: { canonical: "/executive-education" },
};

export default function ExecutiveEducationPage() {
  return <ExecutiveLanding />;
}
