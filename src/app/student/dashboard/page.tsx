import { requireStudent } from "@/lib/auth/guards";
import { LearnerDashboard } from "@/components/student/LearnerDashboard";
import { getLearnerWorkspace, learnerDemo } from "@/lib/server/learner-portal";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Learner portal",
  description: "Your IntelliAfrica programme, lessons, quizzes and completion record.",
};

export default async function StudentDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ enrolled?: string; demo?: string }>;
}) {
  const session = await requireStudent();
  const { enrolled, demo } = await searchParams;
  const isDemo = demo === "1";
  const workspace = isDemo ? learnerDemo : await getLearnerWorkspace(session.user.id);

  return (
    <LearnerDashboard
      name={session.user.name ?? ""}
      workspace={workspace}
      demo={isDemo}
      justEnrolled={enrolled === "1"}
    />
  );
}
