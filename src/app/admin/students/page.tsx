import Link from "next/link";
import { formatAdminDate } from "@/lib/admin/format";
import { listAdminUsers } from "@/lib/server/admin";
import type { UserRole } from "@prisma/client";

export default async function AdminStudentsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; role?: string }>;
}) {
  const params = await searchParams;
  const role =
    params.role === "STUDENT" || params.role === "ADMIN" ? (params.role as UserRole) : "";
  const users = await listAdminUsers({ q: params.q?.trim(), role });

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Students</h1>
          <p>Account records. Roles cannot be changed here.</p>
        </div>
      </div>
      <form className="admin-filters" method="get">
        <input name="q" defaultValue={params.q ?? ""} placeholder="Search name or email" />
        <select name="role" defaultValue={role}>
          <option value="">All roles</option>
          <option value="STUDENT">Students</option>
          <option value="ADMIN">Admins</option>
        </select>
        <button className="admin-btn-secondary" type="submit">
          Filter
        </button>
      </form>
      <div className="admin-table-wrap admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Enrollments</th>
              <th>Completed</th>
              <th>Last activity</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <Link href={`/admin/students/${user.id}`}>{user.name}</Link>
                </td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{formatAdminDate(user.createdAt)}</td>
                <td>{user.enrollments.length}</td>
                <td>
                  {user.enrollments.filter((enrollment) => enrollment.status === "COMPLETED").length}
                </td>
                <td>
                  {user.progress[0]?.lastAccessedAt
                    ? formatAdminDate(user.progress[0].lastAccessedAt)
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
