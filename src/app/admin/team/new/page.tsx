import { TeamMemberForm } from "@/components/admin/TeamMemberForm";
import { createTeamMember } from "@/lib/admin/team-actions";
import { site } from "@/lib/data";
import { listTeamMembers } from "@/lib/server/team";

export const metadata = {
  title: "Add team member",
  description: `${site.name} add team member.`,
};

export default async function NewAdminTeamMemberPage() {
  const members = await listTeamMembers();

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Add team member</h1>
          <p>People need a photo and role. Departments appear as category headings on the organogram.</p>
        </div>
      </div>
      <div className="admin-card">
        <TeamMemberForm
          action={createTeamMember}
          managers={members}
          submitLabel="Add member"
          defaults={{
            name: "",
            slug: "",
            kind: "PERSON",
            role: "",
            image: "",
            bio: "",
            sortOrder: members.length,
            reportsToId: members.find((member) => member.kind === "DEPARTMENT")?.id
              ?? members.find((member) => !member.reportsToId)?.id
              ?? "",
          }}
        />
      </div>
    </>
  );
}
