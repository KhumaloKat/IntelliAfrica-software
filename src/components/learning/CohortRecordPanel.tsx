import { addMentorFeedback, saveCapstone, saveWeeklyPlan } from "@/lib/learning/delivery-actions";
import { formatAdminDate } from "@/lib/admin/format";
import type { getEnrollmentDelivery } from "@/lib/server/delivery";

type EnrollmentDelivery = NonNullable<Awaited<ReturnType<typeof getEnrollmentDelivery>>>;

const statuses = [
  ["PLAN", "Plan"],
  ["IN_DEVELOPMENT", "In development"],
  ["UNDER_REVIEW", "Under review"],
  ["COMPLETE", "Complete"],
] as const;

function weekValue(value: Date | undefined) {
  if (!value) return "";
  return value.toISOString().slice(0, 10);
}

export function CohortRecordPanel({ record }: { record: EnrollmentDelivery }) {
  return (
    <>
      <h1>
        {record.user.name} · {record.course.title}
      </h1>
      <p>
        {record.user.email}. The repository note is stored on this learner record and is not published on the public site.
      </p>
      <form action={saveCapstone} className="admin-form admin-card">
        <h2>Capstone</h2>
        <input type="hidden" name="enrollmentId" value={record.id} />
        <label>
          Status
          <select name="status" defaultValue={record.capstone?.status ?? "PLAN"}>
            {statuses.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Private repository note
          <textarea name="repoNote" rows={4} maxLength={2000} defaultValue={record.capstone?.repoNote ?? ""} />
        </label>
        <button className="admin-btn" type="submit">
          Save capstone
        </button>
      </form>
      <section className="admin-card">
        <h2>Mentor feedback</h2>
        {record.capstone?.feedback.length ? (
          <ul>
            {record.capstone.feedback.map((item) => (
              <li key={item.id}>
                {item.body}
                <span className="admin-muted">
                  {" "}
                  · {item.author.name} · {formatAdminDate(item.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="admin-empty">
            {record.capstone ? "None is recorded yet." : "Save a capstone before adding feedback."}
          </p>
        )}
        <form action={addMentorFeedback} className="admin-form">
          <input type="hidden" name="enrollmentId" value={record.id} />
          <label>
            Note
            <textarea name="body" rows={4} required maxLength={4000} />
          </label>
          <button className="admin-btn" type="submit" disabled={!record.capstone}>
            Add feedback
          </button>
        </form>
      </section>
      <form action={saveWeeklyPlan} className="admin-form admin-card">
        <h2>Weekly plan</h2>
        <input type="hidden" name="enrollmentId" value={record.id} />
        <label>
          Week of
          <input name="weekOf" type="date" required defaultValue={weekValue(record.weeklyPlan?.weekOf)} />
        </label>
        <label>
          Plan
          <textarea name="body" rows={5} required maxLength={4000} defaultValue={record.weeklyPlan?.body ?? ""} />
        </label>
        <button className="admin-btn" type="submit">
          Save weekly plan
        </button>
      </form>
    </>
  );
}
