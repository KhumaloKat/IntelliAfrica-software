import type { Metadata } from "next";
import { InstitutePage } from "@/components/institute/InstitutePage";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Verify a completion record",
  description: "Check whether an IntelliAfrica completion record is current or has been revoked.",
  alternates: { canonical: "/verify" },
};

export default async function VerifyRecordPage({
  searchParams,
}: {
  searchParams: Promise<{ number?: string }>;
}) {
  const number = (await searchParams).number?.trim().toUpperCase() ?? "";
  const record = number
    ? await prisma.certificate
        .findUnique({
          where: { certificateNumber: number },
          select: {
            certificateNumber: true,
            statement: true,
            issuedAt: true,
            revokedAt: true,
            user: { select: { name: true } },
            course: { select: { title: true } },
          },
        })
        .catch(() => null)
    : null;

  return (
    <InstitutePage
      eyebrow="Records"
      title="Verify a completion record"
      lead="Enter the record number. A match shows the learner name, the course, and whether the IntelliAfrica record is current. It is not an external certification."
    >
      <section className="ia-section">
        <div className="container ia-prose">
          <form className="ge-form" method="get">
            <label className="ia-field">
              Record number
              <input name="number" defaultValue={number} required />
            </label>
            <button type="submit">Check record</button>
          </form>
          {number && !record ? <p role="status">No completion record matches that number.</p> : null}
          {record ? (
            <>
              <h2>{record.revokedAt ? "Revoked" : "Current"}</h2>
              <p>{record.user.name}</p>
              <p>{record.course.title}</p>
              <p>{record.certificateNumber}</p>
              <p>Issued {record.issuedAt.toISOString().slice(0, 10)}</p>
              {record.revokedAt ? <p>Revoked {record.revokedAt.toISOString().slice(0, 10)}</p> : null}
              <p>{record.statement}</p>
            </>
          ) : null}
        </div>
      </section>
    </InstitutePage>
  );
}
