import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatAdminDateTime } from "@/lib/admin/format";

const stages = ["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL", "WON", "LOST", "ARCHIVED"] as const;

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ stage?: string }>;
}) {
  const params = await searchParams;
  const stage = stages.find((item) => item === params.stage) ?? "";
  let leads: {
    id: string;
    name: string;
    email: string;
    kind: string;
    stage: string;
    organisation: string | null;
    createdAt: Date;
  }[] = [];
  let unavailable = false;

  try {
    leads = await prisma.lead.findMany({
      where: stage ? { stage } : undefined,
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("[admin leads]", error);
    unavailable = true;
  }

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Leads</h1>
          <p>Software, consulting, corporate, executive and partnership enquiries.</p>
        </div>
      </div>
      {unavailable ? (
        <p className="admin-empty">The lead register is not available until the latest database migration has been applied.</p>
      ) : (
        <>
          <form className="admin-filters" method="get">
            <select name="stage" defaultValue={stage}>
              <option value="">All stages</option>
              {stages.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <button className="admin-btn-secondary" type="submit">
              Filter
            </button>
          </form>
          {leads.length === 0 ? (
            <p className="admin-empty">No leads match this filter.</p>
          ) : (
            <div className="admin-table-wrap admin-card">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Stage</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id}>
                      <td>
                        <Link href={`/admin/leads/${lead.id}`}>{lead.name}</Link>
                        <div className="admin-muted">{lead.organisation || lead.email}</div>
                      </td>
                      <td>{lead.kind}</td>
                      <td>{lead.stage}</td>
                      <td>{formatAdminDateTime(lead.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </>
  );
}
