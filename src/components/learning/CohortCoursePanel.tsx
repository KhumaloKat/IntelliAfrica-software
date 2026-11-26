import Link from "next/link";
import { createLiveSession } from "@/lib/learning/delivery-actions";
import { formatAdminDateTime } from "@/lib/admin/format";
import { capstoneStatusLabel } from "@/lib/server/delivery";
import type { getCourseDelivery } from "@/lib/server/delivery";

type CourseDelivery = NonNullable<Awaited<ReturnType<typeof getCourseDelivery>>>;

export function CohortCoursePanel({
  course,
  recordHref,
  sessionHref,
}: {
  course: CourseDelivery;
  recordHref: (enrollmentId: string) => string;
  sessionHref: (sessionId: string) => string;
}) {
  return (
    <>
      <h1>{course.title}</h1>
      <p>Live sessions here stay off the public schedule. Attendance is marked for enrolled learners only.</p>
      <form action={createLiveSession} className="admin-form admin-card">
        <h2>Add a live session</h2>
        <input type="hidden" name="courseId" value={course.id} />
        <label>
          Title
          <input name="title" required minLength={3} maxLength={160} />
        </label>
        <label>
          Place
          <input name="place" maxLength={200} placeholder="Online or a room" />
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
      <section className="admin-card">
        <h2>Sessions</h2>
        {course.liveSessions.length === 0 ? (
          <p className="admin-empty">No live sessions for this programme.</p>
        ) : (
          <ul>
            {course.liveSessions.map((session) => (
              <li key={session.id}>
                <Link href={sessionHref(session.id)}>{session.title}</Link>
                <span className="admin-muted">
                  {" "}
                  · {formatAdminDateTime(session.startsAt)}–{formatAdminDateTime(session.endsAt)}
                  {session.place ? ` · ${session.place}` : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="admin-card">
        <h2>Learners</h2>
        {course.enrollments.length === 0 ? (
          <p className="admin-empty">No active or completed enrolments.</p>
        ) : (
          <ul>
            {course.enrollments.map((enrollment) => (
              <li key={enrollment.id}>
                <Link href={recordHref(enrollment.id)}>
                  {enrollment.user.name} · {enrollment.user.email}
                </Link>
                <span className="admin-muted">
                  {" "}
                  · {enrollment.capstone ? capstoneStatusLabel[enrollment.capstone.status] : "No capstone"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
