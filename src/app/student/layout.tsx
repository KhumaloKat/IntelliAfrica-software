import { Suspense } from "react";
import { requireStudent } from "@/lib/auth/guards";
import { LearnerShell } from "@/components/student/LearnerShell";
import "@/styles/learner.css";

export default async function StudentLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireStudent();
  return (
    <Suspense>
      <LearnerShell>{children}</LearnerShell>
    </Suspense>
  );
}
