import Link from "next/link";
import type { EnrollmentRequestStatus } from "@prisma/client";
import { formatAdminDate } from "@/lib/admin/format";
import { listAdminEnrollmentRequests } from "@/lib/server/admin";

const STATUSES: EnrollmentRequestStatus[] = [
  "NEW",
  "CONTACTED",
  "QUOTED",
  "APPROVED",
  "APPROVED_PENDING_ACCOUNT",
  "REJECTED",
  "ARCHIVED",
];

export default async function AdminEnrollmentRequestsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const params = await searchParams;
  const status = STATUSES.includes(params.status as EnrollmentRequestStatus)
    ? (params.status as EnrollmentRequestStatus)
    : "";
  const requests = await listAdminEnrollmentRequests({
    q: params.q?.trim(),
    status,
  });

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Training requests</h1>
          <p>Applications are reviewed here. LMS access is granted only after approval.</p>
        </div>
      </div>
      <form className="admin-filters" method="get">
        <input name="q" defaultValue={params.q ?? ""} placeholder="Search name, email, or course" />
        <select name="status" defaultValue={status}>
          <option value="">All statuses</option>
          {STATUSES.map((value) => (
            <option key={value} value={value}>
              {value.replaceAll("_", " ")}
            </option>
          ))}
        </select>
        <button className="admin-btn-secondary" type="submit">
          Filter
        </button>
      </form>
      {requests.length === 0 ? (
        <p className="admin-empty">No training requests match this filter.</p>
      ) : (
        <div className="admin-table-wrap admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Applicant</th>
                <th>Course</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Participants</th>
                <th>Preferred date</th>
                <th>Status</th>
                <th>Submitted</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr
                  key={request.id}
                  className={request.status === "NEW" ? "admin-row-new" : undefined}
                >
                  <td>{request.fullName}</td>
                  <td>{request.course.title}</td>
                  <td>{request.email}</td>
                  <td>{request.phone}</td>
                  <td>{request.numberOfParticipants}</td>
                  <td>
                    {request.preferredDate ? formatAdminDate(request.preferredDate) : "—"}
                  </td>
                  <td>
                    <span className={`admin-badge admin-badge-${request.status.toLowerCase()}`}>
                      {request.status.replaceAll("_", " ")}
                    </span>
                  </td>
                  <td>{formatAdminDate(request.createdAt)}</td>
                  <td>
                    <Link href={`/admin/enrollment-requests/${request.id}`}>View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
