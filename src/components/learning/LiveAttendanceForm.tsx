import { saveLiveAttendance } from "@/lib/learning/delivery-actions";
import { formatAdminDateTime } from "@/lib/admin/format";
import type { getLiveSessionRoster } from "@/lib/server/delivery";

type Roster = NonNullable<Awaited<ReturnType<typeof getLiveSessionRoster>>>;

export function LiveAttendanceForm({ roster }: { roster: Roster }) {
  const { session, learners } = roster;
  return (
    <>
      <h1>{session.title}</h1>
      <p>
        {session.course.title}. {formatAdminDateTime(session.startsAt)}–{formatAdminDateTime(session.endsAt)}
        {session.place ? ` · ${session.place}` : ""}. This session is not on the public schedule.
      </p>
      {learners.length === 0 ? (
        <p className="admin-empty">No active or completed enrolments to mark.</p>
      ) : (
        <form action={saveLiveAttendance} className="admin-form admin-card">
          <input type="hidden" name="sessionId" value={session.id} />
          {learners.map((learner) => (
            <label key={learner.id} className="admin-check">
              <input type="hidden" name="userId" value={learner.id} />
              <input type="checkbox" name="present" value={learner.id} defaultChecked={learner.present === true} />
              {learner.name} · {learner.email}
              {learner.present === null ? " · not marked" : learner.present ? " · present" : " · absent"}
            </label>
          ))}
          <button className="admin-btn" type="submit">
            Save attendance
          </button>
        </form>
      )}
    </>
  );
}
