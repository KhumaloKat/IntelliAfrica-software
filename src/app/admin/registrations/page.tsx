import { releaseInvoiceSeat } from "@/lib/admin/commercial-actions";
import { formatAdminDateTime } from "@/lib/admin/format";
import { formatZar } from "@/lib/payments/money";
import { prisma } from "@/lib/db";

export default async function AdminRegistrationsPage() {
  let rows: {
    id: string;
    name: string;
    email: string;
    status: string;
    amountCents: number;
    createdAt: Date;
    session: { title: string };
  }[] = [];
  let unavailable = false;
  try {
    rows = await prisma.registration.findMany({
      orderBy: { createdAt: "desc" },
      include: { session: { select: { title: true } } },
    });
  } catch (error) {
    console.error("[admin registrations]", error);
    unavailable = true;
  }

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Registrations</h1>
          <p>Invoice requests hold a place. Card payments hold a place only after PayFast confirms them.</p>
        </div>
      </div>
      {unavailable ? (
        <p className="admin-empty">Registrations are not available until the latest database migration has been applied.</p>
      ) : rows.length === 0 ? (
        <p className="admin-empty">No registrations yet.</p>
      ) : (
        <div className="admin-table-wrap admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Session</th>
                <th>Status</th>
                <th>Amount</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>
                    {row.name}
                    <div className="admin-muted">{row.email}</div>
                  </td>
                  <td>{row.session.title}</td>
                  <td>{row.status}</td>
                  <td>{formatZar(row.amountCents)}</td>
                  <td>{formatAdminDateTime(row.createdAt)}</td>
                  <td>
                    {row.status === "INVOICE_REQUESTED" ? (
                      <form action={releaseInvoiceSeat}>
                        <input type="hidden" name="registrationId" value={row.id} />
                        <button type="submit">Release seat</button>
                      </form>
                    ) : null}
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
