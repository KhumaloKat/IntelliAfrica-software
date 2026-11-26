import Link from "next/link";
import { requireInstructor } from "@/lib/auth/guards";
import { createLiveSession } from "@/lib/learning/delivery-actions";
import { formatAdminDateTime } from "@/lib/admin/format";
import { listDeliveryCourses, listLiveSessions } from "@/lib/server/delivery";
import "@/styles/admin.css";

export const dynamic = "force-dynamic";

export default async function InstructorLiveSessionsPage() {
  await requireInstructor();
  const [sessions, courses] = await Promise.all([listLiveSessions(), listDeliveryCourses()]);

  return (
    <main className="admin-main">
      <p>
        <Link href="/instructor">Public schedule attendance</Link>
        {" · "}
        <Link href="/instructor/learners">Learner records</Link>
      </p>
      <h1>Live sessions</h1>
      <p>These sessions belong to a programme. They do not appear on the public schedule.</p>
      <form action={createLiveSession} className="admin-form admin-card">
        <h2>Add a live session</h2>
        <label>
          Programme
          <select name="courseId" required defaultValue="">
            <option value="" disabled>
              Choose a programme
            </option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          Title
          <input name="title" required minLength={3} maxLength={160} />
        </label>
        <label>
          Place
          <input name="place" maxLength={200} />
        </label>
        <label>
          Starts
          <input name="startsAt" type="datetime-local" required />
        </label>
        <label>
          Ends
          <input name="endsAt" type="datetime-local" required />
        </label>
        <button className="admin-btn" type="submit">
          Save session
        </button>
      </form>
      {sessions.length === 0 ? (
        <p className="admin-empty">No live sessions yet.</p>
      ) : (
        <ul>
          {sessions.map((session) => (
            <li key={session.id}>
              <Link href={`/instructor/live/${session.id}`}>{session.title}</Link>
              <span className="admin-muted">
                {" "}
                · {session.course.title} · {formatAdminDateTime(session.startsAt)}
                {session.place ? ` · ${session.place}` : ""}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
