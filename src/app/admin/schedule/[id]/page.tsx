import Link from "next/link";
import { notFound } from "next/navigation";
import { updateSessionOffer } from "@/lib/admin/commercial-actions";
import { prisma } from "@/lib/db";

export default async function AdminSessionOfferPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await prisma.courseSession.findUnique({ where: { id } }).catch(() => null);
  if (!session) {
    notFound();
  }
  const fee = session.feeCents != null ? (session.feeCents / 100).toFixed(2) : "";

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>{session.title}</h1>
          <p>Checkout stays off until this session is confirmed, has capacity, a fee, a VAT choice, and a refund rule.</p>
        </div>
      </div>
      <form action={updateSessionOffer} className="admin-form admin-card">
        <input type="hidden" name="sessionId" value={session.id} />
        <label>
          Fee in rand
          <input name="feeRand" inputMode="decimal" defaultValue={fee} placeholder="0.00" />
        </label>
        <label>
          VAT
          <select name="vatTreatment" defaultValue={session.vatTreatment ?? ""}>
            <option value="">Not set</option>
            <option value="INCLUDED">Included in the fee</option>
            <option value="EXCLUDED">Excluded from the fee</option>
          </select>
        </label>
        <label className="admin-check">
          <input name="examIncluded" type="checkbox" defaultChecked={session.examIncluded === true} />
          Exam voucher is included
        </label>
        <label>
          Refund rule
          <textarea name="refundTerms" rows={4} defaultValue={session.refundTerms ?? ""} />
        </label>
        <p className="admin-muted">
          Confirmed: {session.confirmed ? "yes" : "no"}. Capacity: {session.capacity ?? "not set"}. Places left:{" "}
          {session.placesLeft ?? "not set"}.
        </p>
        <label className="admin-check">
          <input name="checkoutEnabled" type="checkbox" defaultChecked={session.checkoutEnabled} />
          Publish checkout on the public schedule
        </label>
        <button className="admin-btn" type="submit">
          Save offer
        </button>
      </form>
      <p>
        <Link href="/admin/schedule">Back to schedule</Link>
      </p>
    </>
  );
}
