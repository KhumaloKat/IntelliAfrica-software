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
    match: ["/consulting", "/corporate-training", "/executive-education"],
    children: [
      { label: "Academy", href: "/training", note: "Industry-aligned programmes" },
      { label: "Software development", href: "/software-development", note: "From idea to production" },
      { label: "Consulting", href: "/consulting", note: "Strategy and delivery" },
      { label: "Training for organisations", href: "/corporate-training", note: "Cohorts for teams" },
    ],
  },
  { label: "Software Development", href: "/software-development", match: ["/software-development"] },
  {
    label: "Academy",
    href: "/training",
    match: ["/training", "/certifications", "/schedule", "/verify"],
  },
  {
    label: "Industries",
    href: "/industries",
    match: ["/industries"],
    children: [
      { label: "Government and utilities", href: "/industries", note: "Public services and essential infrastructure" },
      { label: "Education", href: "/industries", note: "Learning and campus operations" },
      { label: "Mining and agriculture", href: "/industries", note: "Productivity, safety and sustainability" },
    ],
  },
  { label: "Case Studies", href: "/case-studies", match: ["/case-studies"] },
  { label: "Insights", href: "/insights", match: ["/insights"] },
  {
    label: "About",
    href: "/about",
    match: ["/about", "/partners"],
    children: [
      { label: "About IntelliAfrica", href: "/about", note: "The company behind the work" },
      { label: "Partners", href: "/partners", note: "How we work with others" },
      { label: "Contact", href: "/contact", note: "Talk to the team" },
    ],
  },
];

export function partnerItemActive(item: PartnerNavItem, pathname: string) {
  return (item.match ?? []).some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
