import Link from "next/link";
import { notFound } from "next/navigation";
import { formatAdminDateTime } from "@/lib/admin/format";
import { getAdminCourse } from "@/lib/server/admin";

export default async function AdminCourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = await getAdminCourse(id);
  if (!course) {
    notFound();
  }

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>{course.title}</h1>
          <p>{course.published ? "Published" : "Draft"} · {course.category.name}</p>
        </div>
        <div className="admin-actions">
          <Link className="admin-btn" href={`/admin/courses/${course.id}/edit`}>
            Edit
          </Link>
          <Link className="admin-btn-secondary" href={`/admin/courses/${course.id}/modules`}>
            Manage content
          </Link>
        </div>
      </div>
      <section className="admin-card">
        <p><strong>ID:</strong> {course.id}</p>
        <p><strong>Slug:</strong> {course.slug}</p>
        <p><strong>Enrollments:</strong> {course._count.enrollments}</p>
        <p><strong>Created:</strong> {formatAdminDateTime(course.createdAt)}</p>
        <p><strong>Updated:</strong> {formatAdminDateTime(course.updatedAt)}</p>
        <p>{course.shortDescription}</p>
      </section>
    </>
  );
}
