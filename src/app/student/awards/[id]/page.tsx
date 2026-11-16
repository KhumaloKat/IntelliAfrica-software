import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { requireStudent } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function StudentAwardPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireStudent();
  const { id } = await params;
  const award = await prisma.certificate.findFirst({
    where: { id, userId: session.user.id },
    include: { course: { select: { title: true } }, user: { select: { name: true } } },
  });
  if (!award) {
    notFound();
  }

  return (
    <>
      <section className="heading-page header-text">
        <div className="container">
          <h2>Completion record</h2>
        </div>
      </section>
      <section className="meetings-page">
        <div className="container ia-prose">
          <p>{award.user.name}</p>
          <p>{award.course.title}</p>
          <p>Record {award.certificateNumber}</p>
          <p>Issued {award.issuedAt.toISOString().slice(0, 10)}</p>
          <p>{award.statement}</p>
          {award.revokedAt ? <p>This record was revoked on {award.revokedAt.toISOString().slice(0, 10)}.</p> : null}
          <p>
            <Link href="/student/dashboard">Back to My Learning</Link>
          </p>
        </div>
        <Footer />
      </section>
    </>
  );
}
