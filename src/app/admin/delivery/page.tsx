import Link from "next/link";
import { listDeliveryCourses } from "@/lib/server/delivery";

export const dynamic = "force-dynamic";

export default async function AdminDeliveryPage() {
  const courses = await listDeliveryCourses();
  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Learner delivery</h1>
          <p>Capstones, mentor feedback, weekly plans, and live sessions for enrolled learners. These sessions are not the public schedule.</p>
        </div>
      </div>
      {courses.length === 0 ? (
        <p className="admin-empty">No programmes yet.</p>
      ) : (
        <ul>
          {courses.map((course) => (
            <li key={course.id}>
              <Link href={`/admin/delivery/${course.id}`}>{course.title}</Link>
              <span className="admin-muted">
                {" "}
                · {course._count.enrollments} enrolments · {course._count.liveSessions} live sessions
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
