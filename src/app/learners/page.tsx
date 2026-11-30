import type { Metadata } from "next";
import { LearnerLanding } from "@/components/partner/LearnerLanding";

export const metadata: Metadata = {
  title: "Learners",
  description:
    "IntelliAfrica programmes in software and artificial intelligence. Read a programme, then ask about the next cohort.",
};

export default function LearnersPage() {
  return <LearnerLanding />;
}
