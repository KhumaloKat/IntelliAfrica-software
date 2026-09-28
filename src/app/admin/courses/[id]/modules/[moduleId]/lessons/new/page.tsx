import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm } from "@/components/admin/AdminForm";
import { LessonMediaFields } from "@/components/admin/LessonMediaFields";
import { createLesson } from "@/lib/admin/lesson-actions";
import { getAdminModule } from "@/lib/server/admin";

export default async function NewAdminLessonPage({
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
        <Link href={`/admin/courses/${id}/modules/${moduleId}`}>Back to module</Link>
      </p>
      <h1>Add lesson</h1>
      <section className="admin-card">
        <AdminForm action={createLesson} submitLabel="Create lesson">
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
            <textarea name="content" rows={8} />
          </label>
          <LessonMediaFields />
          <label>
            Sort order
            <input name="sortOrder" type="number" min={1} defaultValue={nextOrder} required />
          </label>
          <label className="admin-check">
            <input type="checkbox" name="published" defaultChecked />
            Published
          </label>
        </AdminForm>
      </section>
    </>
  );
}
