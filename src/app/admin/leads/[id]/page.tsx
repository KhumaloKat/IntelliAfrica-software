import { notFound } from "next/navigation";
import { setLeadStage } from "@/lib/admin/commercial-actions";
import { formatAdminDateTime } from "@/lib/admin/format";
import { prisma } from "@/lib/db";

const stages = ["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL", "WON", "LOST", "ARCHIVED"] as const;

export default async function AdminLeadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lead = await prisma.lead.findUnique({ where: { id } }).catch(() => null);
  if (!lead) {
    notFound();
  }

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>{lead.name}</h1>
          <p>
            {lead.kind} · {lead.email}
            {lead.organisation ? ` · ${lead.organisation}` : ""}
          </p>
        </div>
      </div>
      <div className="admin-card">
        <p>{lead.country || "Country not given"}</p>
        <p>{lead.phone || "Phone not given"}</p>
        <p>Consent recorded. Received {formatAdminDateTime(lead.createdAt)}.</p>
        <p>{lead.message}</p>
        {lead.details ? <pre>{lead.details}</pre> : null}
        <form action={setLeadStage} className="admin-filters">
          <input type="hidden" name="leadId" value={lead.id} />
          <select name="stage" defaultValue={lead.stage}>
            {stages.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
          <button className="admin-btn" type="submit">
            Update stage
          </button>
        </form>
      </div>
    </>
  );
}
