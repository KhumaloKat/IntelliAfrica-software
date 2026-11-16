import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SessionRegisterForm } from "@/components/institute/SessionRegisterForm";
import { InstitutePage } from "@/components/institute/InstitutePage";
import { prisma } from "@/lib/db";
import { formatZar } from "@/lib/payments/money";
import { payfastConfig } from "@/lib/payments/payfast";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string }>;
};

export const metadata: Metadata = {
  title: "Register",
  robots: { index: false, follow: false },
};

const notices: Record<string, string> = {
  details: "Please complete all required fields with valid details.",
  closed: "This session is not open for registration.",
  gateway: "Card checkout is not configured.",
  received: "Thank you. Your invoice request has been received. Our team will contact you using the details provided.",
};

export default async function SessionRegisterPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const query = await searchParams;
  const session = await prisma.courseSession.findUnique({ where: { id } }).catch(() => null);
  if (!session || !session.confirmed) {
    notFound();
  }
  const open =
    session.checkoutEnabled &&
    session.feeCents != null &&
    session.vatTreatment != null &&
    session.examIncluded != null &&
    Boolean(session.refundTerms) &&
    session.placesLeft != null &&
    session.placesLeft > 0 &&
    (!session.cutoffAt || session.cutoffAt.getTime() >= Date.now());
  const gateway = payfastConfig();

  return (
    <InstitutePage
      eyebrow="Registration"
      title={session.title}
      lead={
        open
          ? "Pay by card when the gateway is configured, or request an invoice. A card payment holds a place only after PayFast confirms it."
          : "This confirmed session is not open for public payment."
      }
    >
      <section className="ia-section">
        <div className="container ia-prose">
          {open && session.feeCents != null ? (
            <>
              <p>
                Fee {formatZar(session.feeCents)}. VAT is {session.vatTreatment === "INCLUDED" ? "included" : "excluded"}.
                Exam voucher {session.examIncluded ? "is included" : "is not included"}. Places left: {session.placesLeft}.
              </p>
              <h2>Refund rule for this session</h2>
              <p>{session.refundTerms}</p>
              {query.notice && notices[query.notice] ? (
                <p className="contact-form-error" role="alert">
                  {notices[query.notice]}
                </p>
              ) : null}
              <SessionRegisterForm
                sessionId={session.id}
                cardCheckout={gateway.configured}
                payfastMode={gateway.configured ? gateway.mode : null}
              />
            </>
          ) : (
            <p>
              The fee, VAT treatment, exam inclusion and refund rule for this date have not been approved, the class is full, or registration has closed.{" "}
              <Link href="/contact">Request a private date</Link>.
            </p>
          )}
        </div>
      </section>
    </InstitutePage>
  );
}
