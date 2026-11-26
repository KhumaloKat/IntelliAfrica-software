import Link from "next/link";
import { notFound } from "next/navigation";
import { CohortRecordPanel } from "@/components/learning/CohortRecordPanel";
import { requireInstructor } from "@/lib/auth/guards";
import { getEnrollmentDelivery } from "@/lib/server/delivery";
import "@/styles/admin.css";

export const dynamic = "force-dynamic";

export default async function InstructorLearnerRecordPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireInstructor();
  const { id } = await params;
  const record = await getEnrollmentDelivery(id);
  if (!record) notFound();

  return (
    <main className="admin-main">
      <p>
        <Link href="/instructor/learners">Back to learner records</Link>
      </p>
      <CohortRecordPanel record={record} />
    </main>
  );
}
