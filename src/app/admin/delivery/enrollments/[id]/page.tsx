import Link from "next/link";
import { notFound } from "next/navigation";
import { CohortRecordPanel } from "@/components/learning/CohortRecordPanel";
import { getEnrollmentDelivery } from "@/lib/server/delivery";

export const dynamic = "force-dynamic";

export default async function AdminEnrollmentDeliveryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const record = await getEnrollmentDelivery(id);
  if (!record) notFound();

  return (
    <>
      <p>
        <Link href="/admin/delivery">Back to learner delivery</Link>
      </p>
      <CohortRecordPanel record={record} />
    </>
  );
}
