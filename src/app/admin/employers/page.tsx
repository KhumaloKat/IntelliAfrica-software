import { addOrganisationMember, createOrganisation } from "@/lib/admin/employer-actions";
import { prisma } from "@/lib/db";

export default async function AdminEmployersPage() {
  const organisations = await prisma.organisation.findMany({
    orderBy: { name: "asc" },
    include: {
      owner: { select: { name: true, email: true } },
      members: { include: { user: { select: { name: true, email: true } } } },
    },
  });

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Employers</h1>
          <p>An employer sees only the learners linked to their organisation. They cannot change awards or enrol someone into a paid seat.</p>
        </div>
      </div>
      <form action={createOrganisation} className="admin-form admin-card">
        <label>
          Organisation
          <input name="name" required />
        </label>
        <label>
          Owner email
          <input name="email" type="email" required />
        </label>
        <button className="admin-btn" type="submit">
          Create organisation
        </button>
      </form>
      {organisations.length === 0 ? (
        <p className="admin-empty">No employer organisations yet.</p>
      ) : (
        organisations.map((organisation) => (
          <article key={organisation.id} className="admin-card">
            <h2>{organisation.name}</h2>
            <p>
              {organisation.owner.name} · {organisation.owner.email}
            </p>
            <ul>
              {organisation.members.map((member) => (
                <li key={member.id}>
                  {member.user.name} · {member.user.email}
                </li>
              ))}
            </ul>
            <form action={addOrganisationMember} className="admin-form">
              <input type="hidden" name="organisationId" value={organisation.id} />
              <label>
                Learner email
                <input name="email" type="email" required />
              </label>
              <button type="submit">Add learner</button>
            </form>
          </article>
        ))
      )}
    </>
  );
}
