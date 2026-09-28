import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm } from "@/components/admin/AdminForm";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { createModule, deleteModule, moveModule } from "@/lib/admin/module-actions";
import { getAdminCourseStructure } from "@/lib/server/admin";

export default async function AdminCourseModulesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = await getAdminCourseStructure(id);
  if (!course) {
    notFound();
  }

  const nextOrder = (course.modules.at(-1)?.sortOrder ?? 0) + 1;

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>{course.title} content</h1>
          <p>{course.published ? "Published" : "Draft"} · {course.category.name}</p>
        </div>
        <Link href={`/admin/courses/${course.id}/edit`}>Edit details</Link>
      </div>
      <section className="admin-card">
        <h2>Add module</h2>
        <AdminForm action={createModule} submitLabel="Add module">
          <input type="hidden" name="courseId" value={course.id} />
          <label>
            Title
            <input name="title" required />
          </label>
          <label>
            Description
            <textarea name="description" rows={3} />
          </label>
          <label>
            Sort order
            <input name="sortOrder" type="number" min={1} defaultValue={nextOrder} required />
          </label>
        </AdminForm>
      </section>
      {course.modules.map((module, index) => (
        <section key={module.id} className="admin-card admin-module">
          <div className="admin-page-head">
            <div>
              <h2>
                Module {index + 1}: {module.title}
              </h2>
              <p>{module.lessons.length} lessons</p>
            </div>
            <div className="admin-actions">
              <form action={moveModule}>
                <input type="hidden" name="moduleId" value={module.id} />
                <input type="hidden" name="direction" value="up" />
                <button type="submit">Up</button>
              </form>
              <form action={moveModule}>
                <input type="hidden" name="moduleId" value={module.id} />
                <input type="hidden" name="direction" value="down" />
                <button type="submit">Down</button>
              </form>
              <Link href={`/admin/courses/${course.id}/modules/${module.id}`}>Edit</Link>
              <ConfirmSubmit
                action={deleteModule}
                message="Delete this module and all of its lessons?"
              >
                <input type="hidden" name="moduleId" value={module.id} />
                <button type="submit" className="admin-btn-danger">
                  Delete
                </button>
              </ConfirmSubmit>
            </div>
          </div>
          {module.lessons.length === 0 ? (
            <p className="admin-empty">No lessons yet.</p>
          ) : (
            <ul>
              {module.lessons.map((lesson) => (
                <li key={lesson.id}>
                  <Link href={`/admin/courses/${course.id}/modules/${module.id}/lessons/${lesson.id}`}>
                    {lesson.sortOrder}. {lesson.title}
                  </Link>{" "}
                  {lesson.mediaType === "PDF_SLIDES"
                    ? lesson.pdfUrl
                      ? "· PDF slides configured"
                      : "· No PDF configured"
                    : lesson.videoUrl
                      ? "· Video configured"
                      : "· No video configured"}{" "}
                  · {lesson.published ? "Published" : "Draft"}
                </li>
              ))}
            </ul>
          )}
          <Link href={`/admin/courses/${course.id}/modules/${module.id}/lessons/new`}>
            Add lesson
          </Link>
        </section>
      ))}
    </>
  );
}
