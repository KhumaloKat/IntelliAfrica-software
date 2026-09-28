import Link from "next/link";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { deleteCourse, moveCourse, setCoursePublished } from "@/lib/admin/course-actions";
import { formatAdminDate } from "@/lib/admin/format";
import { getAdminCourseCategories, listAdminCourses } from "@/lib/server/admin";
import { site } from "@/lib/data";

export const metadata = {
  title: "Courses",
  description: `${site.name} course administration.`,
};

export default async function AdminCoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; categoryId?: string; published?: string }>;
}) {
  const params = await searchParams;
  const published =
    params.published === "true" || params.published === "false"
      ? params.published
      : "";
  const isFiltered = Boolean(
    params.q?.trim() || params.categoryId || published,
  );
  const [categories, courses] = await Promise.all([
    getAdminCourseCategories(),
    listAdminCourses({
      q: params.q?.trim() || undefined,
      categoryId: params.categoryId || undefined,
      published,
    }),
  ]);

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Courses</h1>
          <p>Create, publish, and organise training programmes.</p>
        </div>
        <Link className="admin-btn" href="/admin/courses/new">
          Create course
        </Link>
      </div>
      <form className="admin-filters" method="get">
        <input name="q" defaultValue={params.q ?? ""} placeholder="Search title or slug" />
        <select name="categoryId" defaultValue={params.categoryId ?? ""}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <select name="published" defaultValue={published}>
          <option value="">All statuses</option>
          <option value="true">Published</option>
          <option value="false">Draft</option>
        </select>
        <button className="admin-btn-secondary" type="submit">
          Filter
        </button>
      </form>
      {courses.length === 0 ? (
        <p className="admin-empty">No courses match these filters.</p>
      ) : (
        <div className="admin-table-wrap admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Course</th>
                <th>Category</th>
                <th>Published</th>
                <th>Modules</th>
                <th>Lessons</th>
                <th>Created</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course, index) => {
                const lessonCount = course.modules.reduce(
                  (total, module) => total + module._count.lessons,
                  0,
                );
                return (
                  <tr key={course.id}>
                    <td>
                      <div className="admin-order-btns">
                        <form action={moveCourse}>
                          <input type="hidden" name="courseId" value={course.id} />
                          <input type="hidden" name="direction" value="up" />
                          <button type="submit" disabled={!isFiltered && index === 0}>
                            Up
                          </button>
                        </form>
                        <form action={moveCourse}>
                          <input type="hidden" name="courseId" value={course.id} />
                          <input type="hidden" name="direction" value="down" />
                          <button
                            type="submit"
                            disabled={!isFiltered && index === courses.length - 1}
                          >
                            Down
                          </button>
                        </form>
                      </div>
                    </td>
                    <td>
                      <Link href={`/admin/courses/${course.id}`}>{course.title}</Link>
                      <div className="admin-muted">{course.slug}</div>
                    </td>
                    <td>{course.category.name}</td>
                    <td>{course.published ? "Yes" : "Draft"}</td>
                    <td>{course._count.modules}</td>
                    <td>{lessonCount}</td>
                    <td>{formatAdminDate(course.createdAt)}</td>
                    <td>{formatAdminDate(course.updatedAt)}</td>
                    <td>
                      <div className="admin-actions">
                        <Link href={`/admin/courses/${course.id}/edit`}>Edit</Link>
                        <Link href={`/admin/courses/${course.id}/modules`}>Content</Link>
                        <form action={setCoursePublished}>
                          <input type="hidden" name="courseId" value={course.id} />
                          <input
                            type="hidden"
                            name="published"
                            value={course.published ? "false" : "true"}
                          />
                          <button type="submit">
                            {course.published ? "Unpublish" : "Publish"}
                          </button>
                        </form>
                        {course._count.enrollments === 0 ? (
                          <ConfirmSubmit
                            action={deleteCourse}
                            message="Delete this course and all of its modules and lessons?"
                          >
                            <input type="hidden" name="courseId" value={course.id} />
                            <button type="submit" className="admin-btn-danger">
                              Delete
                            </button>
                          </ConfirmSubmit>
                        ) : (
                          <span className="admin-muted">Has enrollments</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
