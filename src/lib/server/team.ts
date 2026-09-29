import "server-only";

import { prisma } from "@/lib/db";
import type { TeamMemberRecord, TeamOrgNode } from "@/lib/team-types";

export type { TeamMemberRecord, TeamOrgNode };

export async function listTeamMembers(): Promise<TeamMemberRecord[]> {
  try {
    return await prisma.teamMember.findMany({
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      select: {
        id: true,
        slug: true,
        kind: true,
        name: true,
        role: true,
        image: true,
        bio: true,
        sortOrder: true,
        reportsToId: true,
      },
    });
  } catch (error) {
    console.error("[team] listTeamMembers", error);
    return [];
  }
}

export async function getTeamMember(id: string) {
  return prisma.teamMember.findUnique({
    where: { id },
  });
}

export function buildTeamOrganogram(members: TeamMemberRecord[]): TeamOrgNode[] {
  const byId = new Map(members.map((member) => [member.id, { ...member, children: [] as TeamOrgNode[] }]));
  const roots: TeamOrgNode[] = [];

  for (const node of byId.values()) {
    if (node.reportsToId && byId.has(node.reportsToId)) {
      byId.get(node.reportsToId)!.children.push(node);
    } else {
      roots.push(node);
    }
  }

  const sortNodes = (nodes: TeamOrgNode[]) => {
    nodes.sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
    for (const node of nodes) {
      sortNodes(node.children);
    }
  };

  sortNodes(roots);
  return roots;
}
