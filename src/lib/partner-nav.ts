export type PartnerLink = {
  label: string;
  href: string;
  note?: string;
};

export type PartnerNavItem = {
  label: string;
  href: string;
  match?: string[];
  children?: PartnerLink[];
};

export const partnerNav: PartnerNavItem[] = [
  {
    label: "Services",
    href: "/#offers",
    match: ["/corporate-training", "/executive-education"],
    children: [
      { label: "Academy", href: "/learners", note: "Software development and AI programmes" },
      { label: "Training for organisations", href: "/corporate-training", note: "Cohorts for teams" },
    ],
  },
  {
    label: "Consulting",
    href: "/consulting",
    match: ["/consulting"],
  },
  {
    label: "Academy",
    href: "/learners",
    match: ["/learners", "/training", "/certifications", "/schedule", "/verify"],
  },
  {
    label: "Industries",
    href: "/industries",
    match: ["/industries"],
  },
  {
    label: "About",
    href: "/about",
    match: ["/about"],
  },
];

export function partnerItemActive(item: PartnerNavItem, pathname: string) {
  return (item.match ?? []).some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
