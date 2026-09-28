import Link from "next/link";
import { site } from "@/lib/data";
import { listAdminLearningPaths } from "@/lib/server/learning-paths";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Learning paths",
  description: `${site.name} learning path administration.`,
};

export default async function AdminLearningPathsPage() {
  const paths = await listAdminLearningPaths();

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Learning paths</h1>
          <p>Study routes shown on the public learning paths page. Course content is edited on each course.</p>
        </div>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Role</th>
              <th>Courses</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {paths.map((path) => (
              <tr key={path.id}>
                <td>{path.title}</td>
                <td>{path.courses.length}</td>
                <td>
                  <Link href={`/admin/learning-paths/${path.id}/edit`}>Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
