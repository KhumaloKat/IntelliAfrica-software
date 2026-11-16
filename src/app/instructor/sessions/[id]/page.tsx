import { notFound } from "next/navigation";
import { saveAttendance } from "@/lib/learning/attendance-actions";
import { requireInstructor } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import "@/styles/admin.css";

export const dynamic = "force-dynamic";

export default async function InstructorSessionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireInstructor();
  const { id } = await params;
  const session = await prisma.courseSession.findUnique({
    where: { id },
    include: {
      registrations: {
        where: { status: { in: ["PAID", "INVOICE_REQUESTED"] } },
        orderBy: { name: "asc" },
        include: { attendance: true },
      },
    },
  });
  if (!session?.confirmed) {
    notFound();
  }

  return (
    <main className="admin-main">
      <h1>{session.title}</h1>
      <p>Places left: {session.placesLeft ?? "—"}. Saving attendance does not change the seat count.</p>
      {session.registrations.length === 0 ? (
        <p className="admin-empty">No paid or invoiced registrations for this session.</p>
      ) : (
        <form action={saveAttendance} className="admin-form admin-card">
          <input type="hidden" name="sessionId" value={session.id} />
          {session.registrations.map((registration) => (
            <label key={registration.id} className="admin-check">
              <input type="hidden" name="registrationId" value={registration.id} />
              <input
                type="checkbox"
                name="present"
                value={registration.id}
                defaultChecked={registration.attendance?.present ?? false}
              />
              {registration.name} · {registration.email} · {registration.status}
            </label>
          ))}
          <button className="admin-btn" type="submit">
            Save attendance
          </button>
        </form>
      )}
    </main>
  );
}
