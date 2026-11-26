import Link from "next/link";
import { requireInstructor } from "@/lib/auth/guards";
import { capstoneStatusLabel, listLearnerRecords } from "@/lib/server/delivery";
import "@/styles/admin.css";

export const dynamic = "force-dynamic";

export default async function InstructorLearnersPage() {
  await requireInstructor();
  const records = await listLearnerRecords();

  return (
    <main className="admin-main">
      <p>
        <Link href="/instructor">Public schedule attendance</Link>
        {" · "}
        <Link href="/instructor/live">Live sessions</Link>
      </p>
      <h1>Learner records</h1>
      <p>Record a capstone, mentor feedback, and the weekly plan for an enrolment.</p>
      {records.length === 0 ? (
        <p className="admin-empty">No active or completed enrolments.</p>
      ) : (
        <ul>
          {records.map((record) => (
            <li key={record.id}>
              <Link href={`/instructor/learners/${record.id}`}>
                {record.user.name} · {record.course.title}
              </Link>
              <span className="admin-muted">
                {" "}
                · {record.capstone ? capstoneStatusLabel[record.capstone.status] : "No capstone"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
