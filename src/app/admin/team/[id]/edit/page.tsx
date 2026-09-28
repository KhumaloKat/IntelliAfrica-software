import { notFound } from "next/navigation";
import { TeamMemberForm } from "@/components/admin/TeamMemberForm";
import { updateTeamMember } from "@/lib/admin/team-actions";
import { site } from "@/lib/data";
import { getTeamMember, listTeamMembers } from "@/lib/server/team";

export const metadata = {
  title: "Edit team member",
  description: `${site.name} edit team member.`,
};

export default async function EditAdminTeamMemberPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [member, members] = await Promise.all([getTeamMember(id), listTeamMembers()]);
  if (!member) {
    notFound();
  }

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Edit team member</h1>
          <p>Update photo, role, or reporting line.</p>
        </div>
      </div>
      <div className="admin-card">
        <TeamMemberForm
          action={updateTeamMember}
          memberId={member.id}
          managers={members.filter((item) => item.id !== member.id)}
          submitLabel="Save member"
          defaults={{
            name: member.name,
            slug: member.slug,
            kind: member.kind,
            role: member.role,
            image: member.image,
            bio: member.bio ?? "",
            sortOrder: member.sortOrder,
            reportsToId: member.reportsToId ?? "",
          }}
        />
      </div>
    </>
  );
}
