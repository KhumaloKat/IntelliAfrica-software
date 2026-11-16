import type { Metadata } from "next";
import { TrainingLanding } from "@/components/institute/TrainingLanding";

export const metadata: Metadata = {
  title: "Professional Training Courses",
  description:
    "Explore AI management, PMP, PRINCE2, ITIL, Scrum, Lean Six Sigma, Sage and SAS professional training.",
  alternates: { canonical: "/training" },
};

export default function TrainingPage() {
  return <TrainingLanding />;
}
