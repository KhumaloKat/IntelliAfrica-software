import Link from "next/link";
import { requireInstructor } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import "@/styles/admin.css";

export const dynamic = "force-dynamic";

export default async function InstructorHomePage() {
  const actor = await requireInstructor();
  const sessions = await prisma.courseSession.findMany({
    where: { confirmed: true },
    orderBy: { startsAt: "desc" },
    select: { id: true, title: true, startsAt: true, placesLeft: true },
  });

  return (
    <main className="admin-main">
      <div className="admin-page-head">
        <div>
          <h1>Attendance</h1>
          <p>
            {actor.name}. Mark who attended a confirmed public session. Programme live sessions, capstones, and weekly plans are separate.
          </p>
          <p>
            <Link href="/instructor/live">Live sessions</Link>
            {" · "}
            <Link href="/instructor/learners">Learner records</Link>
          </p>
        </div>
      </div>
      {sessions.length === 0 ? (
        <p className="admin-empty">No confirmed sessions.</p>
      ) : (
        <ul>
          {sessions.map((session) => (
            <li key={session.id}>
              <Link href={`/instructor/sessions/${session.id}`}>{session.title}</Link>
              <span className="admin-muted"> · {session.startsAt.toISOString().slice(0, 16).replace("T", " ")}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
