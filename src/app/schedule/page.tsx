import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { InstitutePage } from "@/components/institute/InstitutePage";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Schedule",
  description: "Confirmed IntelliAfrica course dates and private cohort requests.",
  alternates: { canonical: "/schedule" },
};

function formatWhen(value: Date) {
  return new Intl.DateTimeFormat("en-ZA", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Johannesburg",
  }).format(value);
}

export default async function SchedulePage() {
  let sessions: {
    id: string;
    title: string;
    delivery: string;
    location: string;
    startsAt: Date;
    endsAt: Date;
    cutoffAt: Date | null;
    instructor: string | null;
    placesLeft: number | null;
    checkoutEnabled: boolean;
    feeCents: number | null;
    vatTreatment: "INCLUDED" | "EXCLUDED" | null;
    examIncluded: boolean | null;
  }[] = [];

  try {
    sessions = await prisma.courseSession.findMany({
      where: { confirmed: true, startsAt: { gte: new Date() } },
      orderBy: { startsAt: "asc" },
    });
  } catch (error) {
    console.error("[schedule]", error);
  }

  const events = sessions.map((session) => {
    const virtual = /virtual|online/i.test(session.delivery);
    const inPerson = /class|person|campus|room/i.test(session.delivery);
    const attendance =
      virtual && inPerson
        ? "https://schema.org/MixedEventAttendanceMode"
        : virtual
          ? "https://schema.org/OnlineEventAttendanceMode"
          : "https://schema.org/OfflineEventAttendanceMode";
    return {
      "@type": "Event",
      name: session.title,
      startDate: session.startsAt.toISOString(),
      endDate: session.endsAt.toISOString(),
      eventAttendanceMode: attendance,
      eventStatus: "https://schema.org/EventScheduled",
      location:
        attendance === "https://schema.org/OnlineEventAttendanceMode"
          ? { "@type": "VirtualLocation", name: session.location }
          : { "@type": "Place", name: session.location },
      organizer: { "@type": "Organization", name: "IntelliAfrica" },
      ...(session.checkoutEnabled && session.feeCents
        ? {
            offers: {
              "@type": "Offer",
              priceCurrency: "ZAR",
              price: (session.feeCents / 100).toFixed(2),
              availability:
                session.placesLeft && session.placesLeft > 0
                  ? "https://schema.org/InStock"
                  : "https://schema.org/SoldOut",
            },
          }
        : {}),
    };
  });

  return (
    <>
      {events.length > 0 ? (
        <JsonLd data={{ "@context": "https://schema.org", "@graph": events }} />
      ) : null}
      <InstitutePage
      eyebrow="Events and schedule"
      title="Find your next learning opportunity"
      lead="Browse confirmed dates and delivery options, or request a private date. A fee is listed only after VAT, exam inclusion and the refund rule for that session are approved."
    >
      <section className="ia-section">
        <div className="container">
          {sessions.length === 0 ? (
            <p className="ia-note">
              There are no confirmed public dates. A listing shows the title, delivery method, city
              or time zone, start and end, registration cutoff, instructor and remaining places.
            </p>
          ) : (
            <table className="ia-table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Delivery</th>
                  <th>Where</th>
                  <th>Starts</th>
                  <th>Ends</th>
                  <th>Cutoff</th>
                  <th>Instructor</th>
                  <th>Places</th>
                  <th>Fee</th>
                </tr>
              </thead>
              <tbody>
                {sessions.map((session) => (
                  <tr key={session.id}>
                    <td>{session.title}</td>
                    <td>{session.delivery}</td>
                    <td>{session.location}</td>
                    <td>{formatWhen(session.startsAt)}</td>
                    <td>{formatWhen(session.endsAt)}</td>
                    <td>{session.cutoffAt ? formatWhen(session.cutoffAt) : "—"}</td>
                    <td>{session.instructor || "—"}</td>
                    <td>{session.placesLeft ?? "—"}</td>
                    <td>
                      {session.checkoutEnabled && session.feeCents ? (
                        <Link href={`/schedule/${session.id}`}>Register</Link>
                      ) : (
                        "Fee not published"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <div className="ia-actions">
            <Link className="ia-btn dark" href="/contact">
              Request a private date
            </Link>
          </div>
        </div>
      </section>
    </InstitutePage>
    </>
  );
}
