import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InstitutePage } from "@/components/institute/InstitutePage";
import { prisma } from "@/lib/db";
import { formatZar } from "@/lib/payments/money";
import { buildPayfastFields, payfastConfig, payfastProcessUrl } from "@/lib/payments/payfast";

type PageProps = { params: Promise<{ id: string; registrationId: string }> };

export const metadata: Metadata = {
  title: "PayFast",
  robots: { index: false, follow: false },
};

export default async function PayfastHandoffPage({ params }: PageProps) {
  const { id, registrationId } = await params;
  const config = payfastConfig();
  if (!config.configured) {
    notFound();
  }
  const registration = await prisma.registration.findFirst({
    where: { id: registrationId, sessionId: id, status: "PENDING_PAYMENT" },
    include: { session: true },
  });
  if (!registration || !registration.session.checkoutEnabled) {
    notFound();
  }
  const { fields, mode } = buildPayfastFields({
    registrationId: registration.id,
    sessionId: registration.sessionId,
    amountCents: registration.amountCents,
    itemName: registration.session.title,
    name: registration.name,
    email: registration.email,
  });

  return (
    <InstitutePage
      eyebrow="Payment"
      title="Continue to PayFast"
      lead={`${formatZar(registration.amountCents)} for ${registration.session.title}. A place is held only after PayFast confirms the payment.`}
    >
      <section className="ia-section">
        <div className="container ia-prose">
          <p>{mode === "sandbox" ? "This payment uses the PayFast sandbox." : "This payment uses the live PayFast gateway."}</p>
          <form action={payfastProcessUrl(mode)} method="post">
            {fields.map(([name, value]) => (
              <input key={name} type="hidden" name={name} value={value} />
            ))}
            <button className="ia-btn dark" type="submit">
              Continue to PayFast
            </button>
          </form>
          <p>
            <Link href={`/schedule/${id}`}>Back to registration</Link>
          </p>
        </div>
      </section>
    </InstitutePage>
  );
}
