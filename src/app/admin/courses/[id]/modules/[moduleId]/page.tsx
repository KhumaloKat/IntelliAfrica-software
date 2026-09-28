import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm } from "@/components/admin/AdminForm";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { LessonMediaFields } from "@/components/admin/LessonMediaFields";
import { createLesson, deleteLesson, moveLesson } from "@/lib/admin/lesson-actions";
import { updateModule } from "@/lib/admin/module-actions";
import { getAdminModule } from "@/lib/server/admin";

export default async function AdminModulePage({
  params,
}: {
  params: Promise<{ id: string; moduleId: string }>;
}) {
  const { id, moduleId } = await params;
  const moduleRecord = await getAdminModule(moduleId);
  if (!moduleRecord || moduleRecord.courseId !== id) {
    notFound();
  }

  const nextOrder = (moduleRecord.lessons.at(-1)?.sortOrder ?? 0) + 1;

  return (
    <>
      <p>
        <Link href={`/admin/courses/${id}/modules`}>Back to content</Link>
      </p>
      <div className="admin-page-head">
        <h1>Edit module</h1>
      </div>
      <section className="admin-card">
        <AdminForm action={updateModule} submitLabel="Save module">
          <input type="hidden" name="courseId" value={id} />
          <input type="hidden" name="moduleId" value={moduleRecord.id} />
          <label>
            Title
            <input name="title" defaultValue={moduleRecord.title} required />
          </label>
          <label>
            Description
            <textarea name="description" rows={3} defaultValue={moduleRecord.description ?? ""} />
          </label>
          <label>
            Sort order
            <input name="sortOrder" type="number" min={1} defaultValue={moduleRecord.sortOrder} required />
          </label>
        </AdminForm>
      </section>
      <section className="admin-card">
        <h2>Lessons</h2>
        {moduleRecord.lessons.map((lesson) => (
          <div key={lesson.id} className="admin-actions" style={{ marginBottom: 12 }}>
            <Link href={`/admin/courses/${id}/modules/${moduleId}/lessons/${lesson.id}`}>
              {lesson.sortOrder}. {lesson.title}
            </Link>
            <form action={moveLesson}>
              <input type="hidden" name="lessonId" value={lesson.id} />
              <input type="hidden" name="direction" value="up" />
              <button type="submit">Up</button>
            </form>
            <form action={moveLesson}>
              <input type="hidden" name="lessonId" value={lesson.id} />
              <input type="hidden" name="direction" value="down" />
              <button type="submit">Down</button>
            </form>
            <ConfirmSubmit action={deleteLesson} message="Delete this lesson?">
              <input type="hidden" name="lessonId" value={lesson.id} />
              <button type="submit" className="admin-btn-danger">
                Delete
              </button>
            </ConfirmSubmit>
          </div>
        ))}
        <h3>Add lesson</h3>
        <AdminForm action={createLesson} submitLabel="Add lesson">
          <input type="hidden" name="moduleId" value={moduleRecord.id} />
          <label>
            Title
            <input name="title" required />
          </label>
          <label>
            Description
            <textarea name="description" rows={3} />
          </label>
          <label>
            Content
            <textarea name="content" rows={6} />
          </label>
          <LessonMediaFields />
          <label>
            Sort order
            <input name="sortOrder" type="number" min={1} defaultValue={nextOrder} required />
          </label>
          <label className="admin-check">
            <input type="checkbox" name="published" />
            Published
          </label>
        </AdminForm>
      </section>
    </>
  );
}
