import { revokeCompletionAward } from "@/lib/learning/award-actions";
import { formatAdminDateTime } from "@/lib/admin/format";
import { prisma } from "@/lib/db";

export default async function AdminAwardsPage() {
  const awards = await prisma.certificate.findMany({
    orderBy: { issuedAt: "desc" },
    include: {
      user: { select: { name: true, email: true } },
      course: { select: { title: true } },
      audits: { orderBy: { createdAt: "desc" }, include: { actor: { select: { name: true } } } },
    },
  });

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Completion records</h1>
          <p>Each record is an IntelliAfrica completion award. Revoking it writes an audit entry and does not delete the history.</p>
        </div>
      </div>
      {awards.length === 0 ? (
        <p className="admin-empty">No completion records yet. Issue one from Enrollments.</p>
      ) : (
        awards.map((award) => (
          <article key={award.id} className="admin-card">
            <h2>
              {award.certificateNumber} · {award.user.name}
            </h2>
            <p>
              {award.course.title} · {award.user.email}
            </p>
            <p>{award.statement}</p>
            <p>{award.revokedAt ? `Revoked ${formatAdminDateTime(award.revokedAt)}` : `Issued ${formatAdminDateTime(award.issuedAt)}`}</p>
            <ul>
              {award.audits.map((audit) => (
                <li key={audit.id}>
                  {audit.action} by {audit.actor.name} · {formatAdminDateTime(audit.createdAt)}
                  {audit.note ? ` · ${audit.note}` : ""}
                </li>
              ))}
            </ul>
            {award.revokedAt ? null : (
              <form action={revokeCompletionAward} className="admin-form">
                <input type="hidden" name="certificateId" value={award.id} />
                <label>
                  Reason for revocation
                  <input name="note" required minLength={8} />
                </label>
                <button type="submit">Revoke record</button>
              </form>
            )}
          </article>
        ))
      )}
    </>
  );
}
