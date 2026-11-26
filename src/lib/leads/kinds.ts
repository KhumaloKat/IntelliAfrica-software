export const leadKinds = ["GENERAL", "CORPORATE", "EXECUTIVE", "CONSULTING", "PARTNERSHIP", "SOFTWARE"] as const;

export type LeadKind = (typeof leadKinds)[number];

export function isLeadKind(value: string | undefined): value is LeadKind {
  return leadKinds.some((kind) => kind === value);
}
