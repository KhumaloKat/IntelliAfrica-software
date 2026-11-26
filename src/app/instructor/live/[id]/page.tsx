import Link from "next/link";
import { notFound } from "next/navigation";
import { LiveAttendanceForm } from "@/components/learning/LiveAttendanceForm";
import { requireInstructor } from "@/lib/auth/guards";
import { getLiveSessionRoster } from "@/lib/server/delivery";
import "@/styles/admin.css";

export const dynamic = "force-dynamic";

export default async function InstructorLiveSessionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireInstructor();
  const { id } = await params;
  const roster = await getLiveSessionRoster(id);
  if (!roster) notFound();

  return (
    <main className="admin-main">
      <p>
        <Link href="/instructor/live">Back to live sessions</Link>
      </p>
      <LiveAttendanceForm roster={roster} />
    </main>
  );
}
