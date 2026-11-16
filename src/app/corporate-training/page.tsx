import type { Metadata } from "next";
import { CorporateLanding } from "@/components/institute/CorporateLanding";

export const metadata: Metadata = {
  title: "Corporate AI & ICT Training",
  description:
    "Custom professional training and executive learning for businesses, institutions and government.",
  alternates: { canonical: "/corporate-training" },
};

export default function CorporateTrainingPage() {
  return <CorporateLanding />;
}
