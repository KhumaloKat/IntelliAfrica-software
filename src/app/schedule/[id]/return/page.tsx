import type { Metadata } from "next";
import Link from "next/link";
import { InstitutePage } from "@/components/institute/InstitutePage";
import { prisma } from "@/lib/db";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ registration?: string }>;
};

export const metadata: Metadata = {
  title: "Payment return",
  robots: { index: false, follow: false },
};

export default async function PaymentReturnPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const query = await searchParams;
  const registration = query.registration
    ? await prisma.registration
        .findFirst({
          where: { id: query.registration, sessionId: id },
          select: { status: true },
        })
        .catch(() => null)
    : null;
  const confirmed = registration?.status === "PAID";

  return (
    <InstitutePage
      eyebrow="Payment"
      title={confirmed ? "Payment received" : "Returned from PayFast"}
      lead={
        confirmed
          ? "Your payment has been received and a place is held. Joining instructions will follow from the team."
          : "PayFast has returned you to IntelliAfrica. A place is confirmed only after the payment notification arrives."
      }
    >
      <section className="ia-section">
        <div className="container">
          <Link className="ia-btn dark" href="/schedule">
            Back to the schedule
          </Link>
        </div>
      </section>
    </InstitutePage>
  );
}
