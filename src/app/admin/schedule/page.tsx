import Link from "next/link";
import { createCourseSession, setSessionConfirmed } from "@/lib/admin/commercial-actions";
import { formatAdminDateTime } from "@/lib/admin/format";
import { prisma } from "@/lib/db";

export default async function AdminSchedulePage() {
  let sessions: {
    id: string;
    title: string;
    location: string;
    startsAt: Date;
    confirmed: boolean;
    checkoutEnabled: boolean;
  }[] = [];
  let unavailable = false;

  try {
    sessions = await prisma.courseSession.findMany({ orderBy: { startsAt: "asc" } });
  } catch (error) {
    console.error("[admin schedule]", error);
    unavailable = true;
  }

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Schedule</h1>
          <p>Only confirmed sessions appear on the public schedule. A fee is public only after checkout is published. Learner live sessions are recorded under Learner delivery and do not appear here.</p>
        </div>
      </div>
      {unavailable ? (
        <p className="admin-empty">Sessions are not available until the latest database migration has been applied.</p>
      ) : (
        <>
          <form action={createCourseSession} className="admin-form admin-card">
            <label>
              Title
              <input name="title" required />
            </label>
            <label>
              Delivery
              <input name="delivery" placeholder="Virtual or classroom" required />
            </label>
            <label>
              City or time zone
              <input name="location" required />
            </label>
            <label>
              Starts
              <input name="startsAt" type="datetime-local" required />
            </label>
            <label>
              Ends
              <input name="endsAt" type="datetime-local" required />
            </label>
            <label>
              Registration cutoff
              <input name="cutoffAt" type="datetime-local" />
            </label>
            <label>
              Instructor
              <input name="instructor" />
            </label>
            <label>
              Capacity
              <input name="capacity" type="number" min={1} />
            </label>
            <label className="admin-check">
              <input name="confirmed" type="checkbox" />
              Confirmed for the public schedule
            </label>
            <button className="admin-btn" type="submit">
              Add session
            </button>
          </form>
          {sessions.length === 0 ? (
            <p className="admin-empty">No sessions yet.</p>
          ) : (
            <div className="admin-table-wrap admin-card">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Starts</th>
                    <th>Public</th>
                    <th>Checkout</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.map((session) => (
                    <tr key={session.id}>
                      <td>
                        {session.title}
                        <div className="admin-muted">{session.location}</div>
                      </td>
                      <td>{formatAdminDateTime(session.startsAt)}</td>
                      <td>{session.confirmed ? "Confirmed" : "Hidden"}</td>
                      <td>{session.checkoutEnabled ? "Checkout" : "No fee"}</td>
                      <td>
                        <Link href={`/admin/schedule/${session.id}`}>Fees</Link>
                        <form action={setSessionConfirmed}>
                          <input type="hidden" name="sessionId" value={session.id} />
                          <button type="submit">{session.confirmed ? "Hide" : "Confirm"}</button>
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </>
  );
}
