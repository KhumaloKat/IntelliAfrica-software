import Link from "next/link";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { deleteTeamMember } from "@/lib/admin/team-actions";
import { site } from "@/lib/data";
import { listTeamMembers } from "@/lib/server/team";

export const metadata = {
  title: "Team",
  description: `${site.name} team administration.`,
};

export default async function AdminTeamPage() {
  const members = await listTeamMembers();
  const byId = new Map(members.map((member) => [member.id, member]));

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Team</h1>
          <p>Add departments and people shown on the public team organogram.</p>
        </div>
        <Link className="admin-btn" href="/admin/team/new">
          Add member
        </Link>
      </div>
      {members.length === 0 ? (
        <p className="admin-empty">No team members yet. Add the first profile.</p>
      ) : (
        <div className="admin-table-wrap admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Photo</th>
                <th>Name</th>
                <th>Type</th>
                <th>Role</th>
                <th>Reports to</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => {
                const manager = member.reportsToId ? byId.get(member.reportsToId) : null;
                return (
                  <tr key={member.id}>
                    <td>
                      {member.kind === "PERSON" && member.image ? (
                        <img className="admin-team-thumb" src={member.image} alt="" />
                      ) : (
                        <span className="admin-muted">{member.kind === "DEPARTMENT" ? "Unit" : "—"}</span>
                      )}
                    </td>
                    <td>
                      {member.name}
                      <div className="admin-muted">{member.slug}</div>
                    </td>
                    <td>{member.kind === "DEPARTMENT" ? "Department" : "Person"}</td>
                    <td>{member.role}</td>
                    <td>{manager ? manager.name : "—"}</td>
                    <td>{member.sortOrder}</td>
                    <td>
                      <div className="admin-actions">
                        <Link href={`/admin/team/${member.id}/edit`}>Edit</Link>
                        <ConfirmSubmit
                          action={deleteTeamMember}
                          message="Remove this person from the team page?"
                        >
                          <input type="hidden" name="memberId" value={member.id} />
                          <button type="submit" className="admin-btn-danger">
                            Remove
                          </button>
                        </ConfirmSubmit>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
