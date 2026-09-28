import Link from "next/link";
import { notFound } from "next/navigation";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { deleteMessage, setMessageStatus } from "@/lib/admin/message-actions";
import { formatAdminDateTime } from "@/lib/admin/format";
import { getAdminMessage } from "@/lib/server/admin";

export default async function AdminMessageDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const message = await getAdminMessage(id);
  if (!message) {
    notFound();
  }

  return (
    <>
      <p>
        <Link href="/admin/messages">Back to messages</Link>
      </p>
      <h1>{message.subject}</h1>
      <section className="admin-card admin-message-body">
        <p>
          <strong>From:</strong> {message.name} ({message.email})
        </p>
        <p>
          <strong>Date:</strong> {formatAdminDateTime(message.createdAt)}
        </p>
        <p>
          <strong>Status:</strong> {message.status === "NEW" ? "Unread" : "Read"}
        </p>
        <p className="admin-message-copy">{message.message}</p>
        <div className="admin-actions">
          <form action={setMessageStatus}>
            <input type="hidden" name="messageId" value={message.id} />
            <input
              type="hidden"
              name="status"
              value={message.status === "NEW" ? "READ" : "NEW"}
            />
            <button type="submit" className="admin-btn-secondary">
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
      </section>
    </>
  );
}
