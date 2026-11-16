export type ClaimType = "completion" | "independent-prep" | "authorised";

export type Programme = {
  slug: string;
  title: string;
  academySlug: string;
  academyTitle: string;
  summary: string;
  level: string;
  duration: string;
  delivery: string;
  claim: ClaimType;
  credentialOwner: string;
  caveat: string;
  audience: string[];
  outcomes: string[];
  focus: string[];
};

export type Academy = {
  slug: string;
  title: string;
  intro: string;
  serves: string;
  programmes: Programme[];
};

const sharedOutcomes = [
  "Interpret the relevant framework in a management setting",
  "Produce a practical work product for a real or case-study initiative",
  "Explain risks, benefits and responsibilities to decision makers",
];

const sharedAudience = [
  "Practitioners building the next level of responsibility",
  "Team leaders and project sponsors",
  "Corporate learning teams and public-sector ICT or management functions",
];

const focusByTitle: Record<string, string[]> = {
  "PMP Exam Preparation": [
    "Leadership and stakeholder management",
    "Delivery approaches",
    "Planning and monitoring",
    "Risk and business value",
  ],
  "PRINCE2 Foundation Preparation": [
    "Principles, practices and processes",
    "Governance roles",
    "Management products",
  ],
  "Professional Scrum Master Preparation": [
    "Scrum accountabilities, events and artefacts",
    "Empiricism and team facilitation",
  ],
  "AI Project Management and PMI-CPMAI Preparation": [
    "AI lifecycle and data readiness",
    "Stakeholder risk, governance and benefits",
  ],
  "ISO IEC 42001 Implementation Readiness": [
    "AI management system scope and policy",
    "Risk, controls, audit and improvement",
  ],
  "Sage ERP Implementation Project Management": [
    "ERP business case and migration risk",
    "Acceptance testing and change control",
  ],
  "SAS Programming for Analysts": [
    "SAS programming basics for business data",
    "Reading, transforming and checking data",
    "Producing a management-ready table or report",
  ],
  "SAS Data Preparation": [
    "Data quality checks",
    "Joining and reshaping business datasets",
    "Documenting a preparation workflow",
  ],
  "SAS Business Analytics": [
    "Question framing for a business decision",
    "Descriptive analysis and comparison",
    "Explaining results without overclaiming certainty",
  ],
  "SAS Visual Analytics for Managers": [
    "Choosing a visual for the decision",
    "Building a dashboard narrative",
    "Reviewing a report for bias and missing context",
  ],
  "SAS Analytics Governance": [
    "Roles for analysts, owners and reviewers",
    "Data use, privacy and model-change records",
    "When an analysis is fit to brief a leader",
  ],
};

const durationByTitle: Record<string, string> = {
  "PMP Exam Preparation": "5 days proposed, aligned to a 35-hour structure",
  "PRINCE2 Foundation Preparation": "Typically 3 days; the current syllabus is confirmed before a cohort",
  "Professional Scrum Master Preparation": "2 days plus self-study",
  "AI Project Management and PMI-CPMAI Preparation": "5 days proposed",
  "ISO IEC 42001 Implementation Readiness": "3–5 days proposed",
  "Sage ERP Implementation Project Management": "3 days proposed",
  "SAS Programming for Analysts": "4 days proposed",
  "SAS Data Preparation": "3 days proposed",
  "SAS Business Analytics": "3 days proposed",
  "SAS Visual Analytics for Managers": "2 days proposed",
  "SAS Analytics Governance": "2 days proposed",
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function credentialOwner(title: string) {
  if (/SAS/.test(title)) return "SAS Institute Inc.";
  if (/PMI-|PMP|CAPM/.test(title)) return "PMI";
  if (/PRINCE2|ITIL/.test(title)) return "PeopleCert";
  if (/Professional Scrum/.test(title)) return "Scrum.org";
  if (/Certified ScrumMaster/.test(title)) return "Scrum Alliance";
  if (/SAFe/.test(title)) return "Scaled Agile, Inc.";
  if (/COBIT|CGEIT|CISA|CISM|CRISC/.test(title)) return "ISACA";
  if (/ECBA|CCBA|CBAP/.test(title)) return "IIBA";
  if (/ISO/.test(title)) return "The relevant ISO committee";
  return "IntelliAfrica";
}

function claimFor(title: string): ClaimType {
  if (title.startsWith("SAS ")) return "completion";
  if (/Preparation/.test(title)) return "independent-prep";
  return "completion";
}

function caveatFor(title: string, claim: ClaimType, owner: string) {
  if (title.startsWith("SAS")) {
    return "IntelliAfrica course completion. SAS and related marks belong to SAS Institute Inc. This is not a SAS-issued certification, and IntelliAfrica is not presented as a SAS partner or authorised training provider.";
  }
  if (claim === "independent-prep") {
    return `Independent preparation for an external ${owner} assessment. Eligibility, the exam fee and the credential are set by ${owner}. Attending this class does not award that credential.`;
  }
  return "IntelliAfrica course completion. A third-party credential is awarded only when a cohort page says the training is officially authorised.";
}

function programme(academySlug: string, academyTitle: string, title: string): Programme {
  const claim = claimFor(title);
  const owner = credentialOwner(title);
  return {
    slug: slugify(title),
    title,
    academySlug,
    academyTitle,
    summary: `Develop the practical capability to apply ${title.replace(/ Preparation$/, "")} in organisational decisions and delivery.`,
    level: claim === "independent-prep" ? "Professional preparation" : "Professional",
    duration: durationByTitle[title] ?? "Confirmed when a cohort is scheduled",
    delivery: "Classroom, virtual or corporate cohort. The mode is confirmed with the date.",
    claim,
    credentialOwner: owner,
    caveat: caveatFor(title, claim, owner),
    audience: sharedAudience,
    outcomes: sharedOutcomes,
    focus: focusByTitle[title] ?? [
      "Framework or method used in the programme",
      "A workplace case or template",
      "How the result is governed and reported",
    ],
  };
}

function academy(
  title: string,
  intro: string,
  titles: string[],
): Academy {
  const slug = slugify(title);
  return {
    slug,
    title,
    intro,
    serves: sharedAudience.join("; ") + ".",
    programmes: titles.map((item) => programme(slug, title, item)),
  };
}

const standardIntro = (topic: string) =>
  `Build practical management capability in ${topic}. Pathways combine applied workplace activities with preparation for a professional examination only where that is the stated award.`;

export const academies: Academy[] = [
  academy("AI Business and Project Management", standardIntro("AI business and project management"), [
    "AI Project Management and PMI-CPMAI Preparation",
    "AI Strategy for Business Leaders",
    "Generative AI for Project Managers",
    "AI Product Management",
    "AI Business Case, ROI and Benefits Realisation",
    "AI PMO and Portfolio Governance",
    "AI Vendor Selection and Procurement",
    "Agentic AI Delivery Governance",
  ]),
  academy("Project, Programme and Portfolio Management", standardIntro("project, programme and portfolio management"), [
    "PMP Exam Preparation",
    "CAPM Exam Preparation",
    "PRINCE2 Foundation Preparation",
    "PRINCE2 Practitioner Preparation",
    "PRINCE2 Agile Preparation",
    "PMI-ACP Preparation",
    "Programme and Portfolio Management",
    "Project Risk and Cost Management",
  ]),
  academy("Agile, Scrum and Software Delivery", standardIntro("Agile, Scrum and software delivery"), [
    "Professional Scrum Master Preparation",
    "Certified ScrumMaster Preparation",
    "Product Owner and Backlog Management",
    "SAFe Fundamentals and Scaling",
    "Kanban and Flow Management",
    "DevOps Delivery Governance",
    "Software Project Management",
    "Software Testing and Release Governance",
  ]),
  academy("ICT Governance and Service Management", standardIntro("ICT governance and service management"), [
    "ITIL Foundation Preparation",
    "COBIT Foundation and Governance",
    "CGEIT Preparation",
    "CISA Preparation",
    "IT Service Management and ISO 20000",
    "TOGAF Enterprise Architecture Overview",
    "IT Vendor and SLA Governance",
    "Digital Service Improvement",
  ]),
  academy("AI Law, Ethics and Governance", standardIntro("AI law, ethics and governance"), [
    "AI Governance for Executives",
    "ISO IEC 42001 Implementation Readiness",
    "NIST AI RMF in Practice",
    "EU AI Act Business Compliance",
    "POPIA and AI Data Protection",
    "AI Impact Assessments",
    "Algorithmic Accountability and Bias",
    "AI Audit, Risk and Assurance",
  ]),
  academy("Lean Six Sigma and Quality", standardIntro("Lean Six Sigma and quality"), [
    "Lean Six Sigma Yellow Belt",
    "Lean Six Sigma Green Belt",
    "Lean Six Sigma Black Belt",
    "Lean Operations and Kaizen",
    "BPMN and Process Mapping",
    "Statistical Process Control",
    "ISO 9001 Quality Management",
    "Lean Digital Transformation",
  ]),
  academy("Sage, ERP and Business Systems", standardIntro("Sage, ERP and business systems"), [
    "Sage Accounting User Training",
    "Sage Payroll Operations",
    "Sage Intacct Overview and Controls",
    "Sage ERP Implementation Project Management",
    "Financial Systems Data Migration",
    "ERP Business Process Mapping",
    "Sage Reporting and Analytics",
    "ERP Change Management",
  ]),
  academy("Cybersecurity and Digital Risk", standardIntro("cybersecurity and digital risk"), [
    "Cybersecurity for Executives",
    "CISM Preparation",
    "CRISC Preparation",
    "ISO 27001 Implementation Readiness",
    "Cyber Risk for Boards",
    "Incident and Crisis Governance",
    "Cloud Security Governance",
    "Business Continuity and ISO 22301",
  ]),
  academy("Digital Intelligence and Brand Protection", standardIntro("digital intelligence and brand protection"), [
    "Social Media Analytics for Business",
    "Social Listening and Brand Intelligence",
    "Social Engineering Awareness",
    "Online Impersonation and Brand Protection",
    "Deepfake and Misinformation Risk",
    "Digital Reputation Crisis Management",
    "Lawful OSINT Management",
    "Digital Evidence Preservation Governance",
  ]),
  academy("Business Analysis and Product Management", standardIntro("business analysis and product management"), [
    "ECBA Preparation",
    "CCBA and CBAP Preparation",
    "PMI-PBA Preparation",
    "Business Requirements Engineering",
    "Digital Product Management",
    "Business Case Development",
    "Change Management for Digital Projects",
    "Business Benefits Realisation",
  ]),
  academy("Enterprise Technology Leadership", standardIntro("enterprise technology leadership"), [
    "Cloud Transformation for Executives",
    "Microsoft Copilot Adoption Governance",
    "AWS and Azure Business Governance",
    "FinOps and Cloud Cost Leadership",
    "ServiceNow ITSM Transformation",
    "Microsoft Dynamics Project Governance",
    "SAP Transformation Oversight",
    "SaaS Vendor and Contract Management",
  ]),
  academy("Executive Leadership and Corporate Governance", standardIntro("executive leadership and corporate governance"), [
    "Chief AI Officer Executive Programme",
    "CIO and CTO Leadership",
    "AI Governance for Boards",
    "Technology Investment Decision-Making",
    "Digital Strategy and Innovation",
    "Public Sector ICT Leadership",
    "Executive Risk and Resilience",
    "Strategic Change Leadership",
  ]),
  academy(
    "SAS Analytics",
    "Learn to prepare data, analyse it and brief leaders with SAS tools. These are IntelliAfrica programmes for analysts and managers. They do not award a SAS certification and they do not imply a SAS partnership.",
    [
      "SAS Programming for Analysts",
      "SAS Data Preparation",
      "SAS Business Analytics",
      "SAS Visual Analytics for Managers",
      "SAS Analytics Governance",
    ],
  ),
];

export const programmes = academies.flatMap((item) => item.programmes);

export function getAcademy(slug: string) {
  return academies.find((item) => item.slug === slug) ?? null;
}

export function getProgramme(slug: string) {
  return programmes.find((item) => item.slug === slug) ?? null;
}

export function claimLabel(claim: ClaimType) {
  if (claim === "independent-prep") return "Independent exam preparation";
  if (claim === "authorised") return "Authorised training";
  return "IntelliAfrica completion award";
}
