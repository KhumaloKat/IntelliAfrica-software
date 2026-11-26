import Link from "next/link";
import { notFound } from "next/navigation";
import { LiveAttendanceForm } from "@/components/learning/LiveAttendanceForm";
import { getLiveSessionRoster } from "@/lib/server/delivery";

export const dynamic = "force-dynamic";

export default async function AdminLiveSessionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const roster = await getLiveSessionRoster(id);
  if (!roster) notFound();

  return (
    <>
      <p>
        <Link href={`/admin/delivery/${roster.session.courseId}`}>Back to programme</Link>
      </p>
      <LiveAttendanceForm roster={roster} />
    </>
  );
}
