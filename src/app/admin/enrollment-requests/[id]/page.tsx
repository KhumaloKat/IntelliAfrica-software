import Link from "next/link";
import { notFound } from "next/navigation";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { AdminForm } from "@/components/admin/AdminForm";
import {
  addEnrollmentRequestNote,
  approveEnrollmentRequest,
  archiveEnrollmentRequest,
  rejectEnrollmentRequest,
  sendEnrollmentQuote,
  updateEnrollmentRequestStatus,
} from "@/lib/admin/enrollment-request-actions";
import { formatAdminDate, formatAdminDateTime } from "@/lib/admin/format";
import { getAdminEnrollmentRequest } from "@/lib/server/admin";

function display(value: string | null | undefined) {
  return value?.trim() ? value : "—";
}

export default async function AdminEnrollmentRequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const request = await getAdminEnrollmentRequest(id);
  if (!request) {
    notFound();
  }

  return (
    <>
      <p>
        <Link href="/admin/enrollment-requests">Back to training requests</Link>
      </p>
      <div className="admin-page-head">
        <div>
          <h1>{request.fullName}</h1>
          <p>
            {request.course.title} · {request.status.replaceAll("_", " ")}
          </p>
        </div>
      </div>

      <section className="admin-card">
        <h2>Applicant information</h2>
        <p><strong>Full name:</strong> {request.fullName}</p>
        <p><strong>Email:</strong> {request.email}</p>
        <p><strong>Phone:</strong> {request.phone}</p>
        <p><strong>Organization:</strong> {display(request.organization)}</p>
        <p><strong>Country:</strong> {display(request.country)}</p>
      </section>

      <section className="admin-card">
        <h2>Training request</h2>
        <p><strong>Course:</strong> {request.course.title}</p>
        <p><strong>Training type:</strong> {request.trainingType}</p>
        <p>
          <strong>Preferred date:</strong>{" "}
          {request.preferredDate ? formatAdminDate(request.preferredDate) : "—"}
        </p>
        <p><strong>Preferred location:</strong> {display(request.preferredLocation)}</p>
        <p><strong>Participants:</strong> {request.numberOfParticipants}</p>
        <p><strong>Experience level:</strong> {display(request.experienceLevel)}</p>
        <p style={{ whiteSpace: "pre-wrap" }}>
          <strong>Message:</strong> {display(request.message)}
        </p>
      </section>

      <section className="admin-card">
        <h2>Request metadata</h2>
        <p><strong>Submitted:</strong> {formatAdminDateTime(request.createdAt)}</p>
        <p><strong>Updated:</strong> {formatAdminDateTime(request.updatedAt)}</p>
        <p><strong>Status:</strong> {request.status.replaceAll("_", " ")}</p>
        <p><strong>Reviewed by:</strong> {request.reviewedBy?.name ?? "—"}</p>
        {request.notificationSentAt ? (
          <p><strong>Admin email sent:</strong> {formatAdminDateTime(request.notificationSentAt)}</p>
        ) : null}
        {request.notificationError ? (
          <p className="admin-alert">{request.notificationError}</p>
        ) : null}
      </section>

      <section className="admin-card">
        <h2>Quote</h2>
        <p>
          <strong>Amount:</strong>{" "}
          {request.quoteAmount ? `${request.quoteAmount.toString()} ${request.quoteCurrency ?? ""}` : "—"}
        </p>
        <p>
          <strong>Quote sent:</strong>{" "}
          {request.quoteSentAt ? formatAdminDateTime(request.quoteSentAt) : "—"}
        </p>
        <p style={{ whiteSpace: "pre-wrap" }}>
          <strong>Quote message:</strong> {display(request.quoteMessage)}
        </p>
        <AdminForm action={sendEnrollmentQuote} submitLabel="Save quote">
          <input type="hidden" name="requestId" value={request.id} />
          <label>
            Amount
            <input name="quoteAmount" type="number" step="0.01" min="1" required />
          </label>
          <label>
            Currency
            <input name="quoteCurrency" defaultValue="ZAR" required />
          </label>
          <label>
            Message
            <textarea name="quoteMessage" rows={5} />
          </label>
        </AdminForm>
      </section>

      <section className="admin-card">
        <h2>Admin notes</h2>
        <p style={{ whiteSpace: "pre-wrap" }}>{display(request.adminNotes)}</p>
        <AdminForm action={addEnrollmentRequestNote} submitLabel="Save note">
          <input type="hidden" name="requestId" value={request.id} />
          <label>
            Notes
            <textarea name="adminNotes" rows={5} defaultValue={request.adminNotes ?? ""} required />
          </label>
        </AdminForm>
      </section>

      <section className="admin-card">
        <h2>Actions</h2>
        <div className="admin-actions">
          {request.status === "NEW" ? (
            <form action={updateEnrollmentRequestStatus}>
              <input type="hidden" name="requestId" value={request.id} />
              <input type="hidden" name="status" value="CONTACTED" />
              <button type="submit" className="admin-btn-secondary">
                Mark contacted
              </button>
            </form>
          ) : null}
          <AdminForm action={approveEnrollmentRequest} submitLabel="Approve & Enrol">
            <input type="hidden" name="requestId" value={request.id} />
          </AdminForm>
          <ConfirmSubmit
            action={rejectEnrollmentRequest}
            message="Reject this training request?"
          >
            <input type="hidden" name="requestId" value={request.id} />
            <button type="submit" className="admin-btn-danger">
              Reject
            </button>
          </ConfirmSubmit>
          <ConfirmSubmit
            action={archiveEnrollmentRequest}
            message="Archive this training request?"
          >
            <input type="hidden" name="requestId" value={request.id} />
            <button type="submit" className="admin-btn-secondary">
              Archive
            </button>
          </ConfirmSubmit>
        </div>
      </section>
    </>
  );
}
