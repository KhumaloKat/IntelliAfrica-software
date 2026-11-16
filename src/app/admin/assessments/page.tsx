import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function AdminAssessmentsPage() {
  const lessons = await prisma.lesson.findMany({
    where: { published: true },
    orderBy: { title: "asc" },
    select: {
      id: true,
      title: true,
      quiz: { select: { id: true, _count: { select: { attempts: true } } } },
      module: { select: { course: { select: { title: true } } } },
    },
  });

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Assessments</h1>
          <p>A quiz belongs to a published lesson. Attempts are IntelliAfrica records.</p>
        </div>
      </div>
      {lessons.length === 0 ? (
        <p className="admin-empty">No published lessons yet.</p>
      ) : (
        <ul>
          {lessons.map((lesson) => (
            <li key={lesson.id}>
              <Link href={`/admin/assessments/${lesson.id}`}>
                {lesson.module.course.title}: {lesson.title}
              </Link>
              <span className="admin-muted">
                {" "}
                · {lesson.quiz ? `${lesson.quiz._count.attempts} attempts` : "no quiz"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
