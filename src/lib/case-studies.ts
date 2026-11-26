export const caseOffers = [
  { id: "software", label: "Software" },
  { id: "consulting", label: "Consulting" },
  { id: "academy", label: "Academy" },
] as const;

export const caseIndustries = [
  "Government and utilities",
  "Education",
  "Mining and agriculture",
] as const;

export type CaseOffer = (typeof caseOffers)[number]["id"];
export type CaseIndustry = (typeof caseIndustries)[number];

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  offer: CaseOffer;
  industry: CaseIndustry;
  challenge: string;
  approach: string;
  solution: string;
  skills: string[];
};

const evidenceSlots = [
  { title: "Screenshots", detail: "No screenshot is published. A client image is added only after that client approves it." },
  { title: "Overview", detail: "No client overview is published. This slot stays empty until an approved summary exists." },
  { title: "Feedback", detail: "No client feedback is published. A quote is added only with the client’s approval." },
  { title: "Implementation notes", detail: "No implementation record is published. Notes are added only from approved project work." },
] as const;

export function caseEvidence() {
  return evidenceSlots;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "utility-operations-portal",
    title: "Utility operations portal",
    summary:
      "A concept for a secure portal where a public-sector team could see service requests, field work and asset information in one place.",
    offer: "software",
    industry: "Government and utilities",
    challenge:
      "Field teams and office staff often keep requests, work orders and asset notes in separate tools, so a status update is hard to trust.",
    approach:
      "Start with one service journey. Agree the users, the data they may see, and the systems the portal would need to read. Confirm scope in a statement of work before build.",
    solution:
      "A portal concept with work orders, request tracking and asset locations. It is a design for discussion, not a system that has been delivered to a named organisation.",
    skills: [
      "How to describe a service journey before screens are drawn",
      "How request, work-order and asset data fit together",
      "How to review a handover note for what is still unknown",
    ],
  },
  {
    slug: "delivery-team-pathway",
    title: "Delivery-team learning pathway",
    summary:
      "A concept for a closed cohort that takes a campus or learning-operations team through published software programmes.",
    offer: "academy",
    industry: "Education",
    challenge:
      "A team that supports learning systems may not share a way to specify, build and test a small change.",
    approach:
      "Choose a short sequence from the published catalogue, such as software foundations, full-stack development and software testing. Dates and the award are confirmed before the cohort starts.",
    solution:
      "A pathway concept for one team, using programmes that already state their outcomes and credentials. It is not a record of a cohort that has run.",
    skills: [
      "A shared language for a user journey, an API and a test case",
      "How to keep practice evidence for an IntelliAfrica certificate",
      "What the programme does not award, including a QCTO certificate",
    ],
  },
  {
    slug: "operations-technology-roadmap",
    title: "Operations technology roadmap",
    summary:
      "A concept for an advisory engagement that turns field-operations goals into a practical technology roadmap.",
    offer: "consulting",
    industry: "Mining and agriculture",
    challenge:
      "Leaders may need to choose between repairing current tools and replacing them, without a shared view of the work those tools support.",
    approach:
      "Follow the consulting sequence: understand the operation, assess the current tools, recommend a direction, then plan only the first implementation step.",
    solution:
      "A concept pack of an assessment, a target outline and a sequenced roadmap. It is not advice that has been given to a named mine, farm or company.",
    skills: [
      "How to separate a decision from a tool purchase",
      "How to read a roadmap for what is in the first step and what is later",
      "How to keep sponsorship with the people who run the operation",
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug) ?? null;
}

export function caseOfferLabel(offer: CaseOffer) {
  return caseOffers.find((item) => item.id === offer)?.label ?? offer;
}
