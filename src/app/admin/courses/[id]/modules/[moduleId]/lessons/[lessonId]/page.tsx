import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm } from "@/components/admin/AdminForm";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { LessonMediaFields } from "@/components/admin/LessonMediaFields";
import { deleteLesson, updateLesson } from "@/lib/admin/lesson-actions";
import { getAdminLesson } from "@/lib/server/admin";

function mediaStatus(lesson: {
  mediaType: "VIDEO" | "PDF_SLIDES";
  videoUrl: string | null;
  pdfUrl: string | null;
}) {
  if (lesson.mediaType === "PDF_SLIDES") {
    return lesson.pdfUrl ? "PDF slides configured" : "No PDF configured";
  }
  return lesson.videoUrl ? "Video configured" : "No video configured";
}

export default async function EditAdminLessonPage({
  params,
}: {
  params: Promise<{ id: string; moduleId: string; lessonId: string }>;
}) {
  const { id, moduleId, lessonId } = await params;
  const lesson = await getAdminLesson(lessonId);
  if (!lesson || lesson.moduleId !== moduleId || lesson.module.courseId !== id) {
    notFound();
  }

  return (
    <>
      <p>
        <Link href={`/admin/courses/${id}/modules/${moduleId}`}>Back to module</Link>
      </p>
      <h1>Edit lesson</h1>
      <p>
        {mediaStatus(lesson)} · {lesson.published ? "Published" : "Draft"}
      </p>
      <section className="admin-card">
        <AdminForm action={updateLesson} submitLabel="Save lesson">
          <input type="hidden" name="lessonId" value={lesson.id} />
          <input type="hidden" name="moduleId" value={lesson.moduleId} />
          <label>
            Title
            <input name="title" defaultValue={lesson.title} required />
          </label>
          <label>
            Description
            <textarea name="description" rows={3} defaultValue={lesson.description ?? ""} />
          </label>
          <label>
            Content
            <textarea name="content" rows={10} defaultValue={lesson.content ?? ""} />
          </label>
          <LessonMediaFields
            mediaType={lesson.mediaType}
            videoUrl={lesson.videoUrl ?? ""}
            pdfUrl={lesson.pdfUrl ?? ""}
            pdfPageCount={lesson.pdfPageCount}
          />
          <label>
            Sort order
            <input name="sortOrder" type="number" min={1} defaultValue={lesson.sortOrder} required />
          </label>
          <label className="admin-check">
            <input type="checkbox" name="published" defaultChecked={lesson.published} />
            Published
          </label>
        </AdminForm>
        <ConfirmSubmit action={deleteLesson} message="Delete this lesson?">
          <input type="hidden" name="lessonId" value={lesson.id} />
          <button type="submit" className="admin-btn-danger">
            Delete lesson
          </button>
        </ConfirmSubmit>
      </section>
    </>
  );
}
