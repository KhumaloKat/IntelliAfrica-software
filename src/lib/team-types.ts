export type TeamMemberRecord = {
  id: string;
  slug: string;
  kind: "PERSON" | "DEPARTMENT";
  name: string;
  role: string;
  image: string;
  bio: string | null;
  sortOrder: number;
  reportsToId: string | null;
};

export type TeamOrgNode = TeamMemberRecord & {
  children: TeamOrgNode[];
};
