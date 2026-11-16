import { requireEmployer } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import "@/styles/admin.css";

export const dynamic = "force-dynamic";

export default async function EmployerHomePage() {
  const owner = await requireEmployer();
  const organisation = await prisma.organisation.findUnique({
    where: { ownerId: owner.id },
    include: {
      members: {
        include: {
          user: {
            select: {
              name: true,
              email: true,
              enrollments: {
                select: {
                  id: true,
                  status: true,
                  courseId: true,
                  course: { select: { title: true } },
                },
              },
              certificates: {
                select: { courseId: true, certificateNumber: true, revokedAt: true },
              },
            },
          },
        },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  return (
    <div className="admin-main">
      <div className="admin-page-head">
        <div>
          <h1>{organisation?.name ?? "Employer"}</h1>
          <p>{owner.name}. This report lists linked learners, their course status, and IntelliAfrica completion records.</p>
        </div>
      </div>
      {!organisation || organisation.members.length === 0 ? (
        <p className="admin-empty">No learners are linked yet.</p>
      ) : (
        organisation.members.map((member) => (
          <article key={member.id} className="admin-card">
            <h2>
              {member.user.name} · {member.user.email}
            </h2>
            {member.user.enrollments.length === 0 ? (
              <p>No course enrolments.</p>
            ) : (
              <ul>
                {member.user.enrollments.map((enrollment) => {
                  const award = member.user.certificates.find((item) => item.courseId === enrollment.courseId);
                  return (
                    <li key={enrollment.id}>
                      {enrollment.course.title} · {enrollment.status}
                      {award
                        ? ` · ${award.certificateNumber} ${award.revokedAt ? "(revoked)" : "(current)"}`
                        : " · no completion record"}
                    </li>
                  );
                })}
              </ul>
            )}
          </article>
        ))
      )}
    </div>
  );
}
