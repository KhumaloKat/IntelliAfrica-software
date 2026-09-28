import Link from "next/link";
import type { ContactStatus } from "@prisma/client";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { deleteMessage, setMessageStatus } from "@/lib/admin/message-actions";
import { formatAdminDateTime } from "@/lib/admin/format";
import { listAdminMessages } from "@/lib/server/admin";

export default async function AdminMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const params = await searchParams;
  const status =
    params.status === "NEW" || params.status === "READ"
      ? (params.status as ContactStatus)
      : "";
  const messages = await listAdminMessages({ status });

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Messages</h1>
          <p>Contact form submissions.</p>
        </div>
      </div>
      <form className="admin-filters" method="get">
        <select name="status" defaultValue={status}>
          <option value="">All</option>
          <option value="NEW">Unread</option>
          <option value="READ">Read</option>
        </select>
        <button className="admin-btn-secondary" type="submit">
          Filter
        </button>
      </form>
      {messages.length === 0 ? (
        <p className="admin-empty">No messages match this filter.</p>
      ) : (
      <div className="admin-table-wrap admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Date</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {messages.map((message) => (
              <tr key={message.id}>
                <td>
                  <Link href={`/admin/messages/${message.id}`}>{message.name}</Link>
                  <div className="admin-muted">{message.email}</div>
                </td>
                <td>{message.subject}</td>
                <td>{message.status === "NEW" ? "Unread" : "Read"}</td>
                <td>{formatAdminDateTime(message.createdAt)}</td>
                <td>
                  <div className="admin-actions">
                    <form action={setMessageStatus}>
                      <input type="hidden" name="messageId" value={message.id} />
                      <input
                        type="hidden"
                        name="status"
                        value={message.status === "NEW" ? "READ" : "NEW"}
                      />
                      <button type="submit">
                        {message.status === "NEW" ? "Mark read" : "Mark unread"}
                      </button>
                    </form>
                    <ConfirmSubmit action={deleteMessage} message="Delete this message?">
                      <input type="hidden" name="messageId" value={message.id} />
                      <button type="submit" className="admin-btn-danger">
                        Delete
                      </button>
                    </ConfirmSubmit>
                  </div>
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
