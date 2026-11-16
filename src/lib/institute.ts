export const institute = {
  name: "IntelliAfrica",
  descriptor: "Institute for AI, Business & Technology Management",
  tagline: "Learn. Lead. Govern. Transform.",
  heroEyebrow: "AI · Projects · Governance · SAS",
  heroTitle: "Lead the Future of AI, Technology and Business.",
  heroLead:
    "Gain the management capabilities to deliver successful AI initiatives, govern digital risk and lead complex technology projects. IntelliAfrica brings together professional training, certification preparation, SAS analytics, executive education and practical consulting.",
};

export const primaryNav = [
  { label: "Training", href: "/training" },
  { label: "Certifications", href: "/certifications" },
  { label: "Consulting", href: "/consulting" },
  { label: "Corporate", href: "/corporate-training" },
  { label: "Executive", href: "/executive-education" },
  { label: "Resources", href: "/insights" },
] as const;

export const pathCards = [
  {
    title: "Professional certification",
    copy: "Prepare for respected credentials in project management, Agile, IT service management, governance and quality.",
    cta: "Explore certifications",
    href: "/certifications",
  },
  {
    title: "Corporate learning",
    copy: "Develop high-performing teams through customised, instructor-led and blended learning.",
    cta: "Train your team",
    href: "/corporate-training",
  },
  {
    title: "Consulting and advisory",
    copy: "Translate AI strategies, digital investments and governance priorities into delivery roadmaps.",
    cta: "Explore consulting",
    href: "/consulting",
  },
  {
    title: "Executive education",
    copy: "Help directors and technology leaders make responsible decisions about innovation, risk and value.",
    cta: "Executive programmes",
    href: "/executive-education",
  },
] as const;

export const differences = [
  "Training with business outcomes",
  "Management-focused AI education",
  "Practical application through projects and templates",
  "Integrated learning and advisory capability",
  "Local and international business governance context",
  "Hybrid delivery for professionals and institutions",
  "Transparent certification and accreditation status",
];

export const pathwayGroups = [
  { id: "delivery", label: "Projects & delivery" },
  { id: "governance", label: "Governance" },
  { id: "systems", label: "Systems & analytics" },
] as const;

export type PathwayGroup = (typeof pathwayGroups)[number]["id"];

export const pathways = [
  {
    slug: "ai-project-manager",
    group: "delivery",
    icon: "fa-lightbulb-o",
    name: "AI Project Manager",
    sequence: "Project fundamentals → AI project lifecycle → AI governance → PMI-CPMAI preparation",
  },
  {
    slug: "technology-project-leader",
    group: "delivery",
    icon: "fa-sitemap",
    name: "Technology Project Leader",
    sequence: "CAPM/PMP → PRINCE2 → risk management → portfolio leadership",
  },
  {
    slug: "scrum-master",
    group: "delivery",
    icon: "fa-refresh",
    name: "Scrum Master",
    sequence: "Agile principles → PSM/CSM preparation → facilitation → scaling",
  },
  {
    slug: "ict-governance-specialist",
    group: "governance",
    icon: "fa-shield",
    name: "ICT Governance Specialist",
    sequence: "ITIL → COBIT → IT governance → implementation assessment",
  },
  {
    slug: "ai-governance-practitioner",
    group: "governance",
    icon: "fa-gavel",
    name: "AI Governance Practitioner",
    sequence: "Privacy foundations → AI risk → ISO/IEC 42001 → AI assessments",
  },
  {
    slug: "erp-business-consultant",
    group: "systems",
    icon: "fa-cubes",
    name: "ERP Business Consultant",
    sequence: "Sage business systems → ERP governance → migration → change management",
  },
  {
    slug: "sas-analytics-practitioner",
    group: "systems",
    icon: "fa-bar-chart",
    name: "SAS Analytics Practitioner",
    sequence: "SAS programming → data preparation → business analytics → visual reporting",
  },
] as const satisfies readonly {
  slug: string;
  group: PathwayGroup;
  icon: string;
  name: string;
  sequence: string;
}[];

export function pathwaySteps(sequence: string) {
  return sequence.split(" → ").map((step) => step.charAt(0).toUpperCase() + step.slice(1));
}

export const consultingHighlights = [
  "AI Strategy & Governance",
  "Project Management and PMO",
  "ICT Governance",
  "Software Delivery",
  "ERP Transformation",
  "Digital Trust",
] as const;

export const academies = [
  "AI Business & Project Management",
  "Project, Programme & Portfolio Management",
  "Agile, Scrum & Software Delivery",
  "ICT Governance & Service Management",
  "AI Law, Ethics & Governance",
  "Lean Six Sigma & Quality",
  "Sage, ERP & Business Systems",
  "Cybersecurity & Digital Risk",
  "Digital Intelligence & Brand Protection",
  "Business Analysis & Product Management",
  "Enterprise Technology Leadership",
  "Executive Leadership & Corporate Governance",
] as const;

export const consultingServices = [
  {
    title: "AI Strategy and Transformation",
    intro:
      "Assess AI readiness, prioritise use cases, build investment cases and create accountable adoption roadmaps.",
    deliverables: "AI maturity diagnostic, business-case portfolio, 12–24 month roadmap, benefits dashboard.",
  },
  {
    title: "AI Governance, Risk and Compliance",
    intro: "Design AI policies, responsibilities, assurance processes and risk controls.",
    deliverables: "AI governance charter, model register, impact assessment, control matrix, training plan.",
  },
  {
    title: "Project, Programme and PMO Advisory",
    intro: "Establish PMOs, recover projects, evaluate portfolios and improve delivery controls.",
    deliverables: "PMO operating model, delivery framework, risk and benefits registers, portfolio dashboard.",
  },
  {
    title: "ICT Governance and IT Service Improvement",
    intro: "Strengthen ICT oversight, service outcomes, vendors, controls and executive reporting.",
    deliverables: "Governance gap assessment, ITSM roadmap, SLA catalogue, risk and controls register.",
  },
  {
    title: "Software Delivery and Agile Transformation",
    intro: "Improve Agile operating models, product governance, quality and release predictability.",
    deliverables: "Agile maturity review, backlog model, sprint and release controls, vendor scorecard.",
  },
  {
    title: "Lean Six Sigma and Process Improvement",
    intro: "Diagnose operational inefficiency and deliver measurable process changes.",
    deliverables: "Value stream map, process redesign, improvement charter, KPI measurement plan.",
  },
  {
    title: "Sage and ERP Transformation Advisory",
    intro: "Plan and govern finance system adoption, data migration, vendor selection and user readiness.",
    deliverables: "ERP selection criteria, implementation governance plan, migration controls, adoption plan.",
  },
  {
    title: "Digital Intelligence and Online Protection",
    intro:
      "Design lawful organisational monitoring, awareness, brand risk and incident-response programmes.",
    deliverables:
      "Digital risk assessment, monitoring governance policy, impersonation playbook, awareness programme.",
  },
] as const;

export const corporateProgrammes = [
  { name: "AI Leadership Bootcamp", duration: "2–3 days", outcome: "Identify AI use cases, govern risks and define measurable investment outcomes." },
  { name: "AI Governance for Boards", duration: "1–2 days", outcome: "Establish board oversight responsibilities, policies and reporting expectations." },
  { name: "Enterprise Project Management Academy", duration: "5–10 days", outcome: "Apply common project delivery language, controls and practical templates." },
  { name: "Agile Software Delivery Academy", duration: "5–10 days", outcome: "Improve product prioritisation, delivery flow and release governance." },
  { name: "ICT Governance Masterclass", duration: "3–5 days", outcome: "Strengthen ICT ownership, oversight, service and risk control." },
  { name: "Lean Six Sigma Improvement Academy", duration: "5–15 days", outcome: "Deliver measurable process improvements using structured methods." },
  { name: "Sage Business Systems Academy", duration: "Custom", outcome: "Improve finance software adoption, reporting and process ownership." },
  { name: "Graduate Technology Leadership Academy", duration: "3–12 months", outcome: "Develop entry-level management skills through mentored capstone projects." },
] as const;

export const approachSteps = ["Discover", "Assess", "Design", "Equip", "Implement", "Measure"] as const;

export const aboutCopy = {
  title: "Where Technology Management Meets Business Impact.",
  lead: "IntelliAfrica AI Institute and Consulting Services is a professional education and management consulting organisation dedicated to the business, governance, leadership and project-delivery dimensions of artificial intelligence, ICT and software. We help individuals and institutions develop the capabilities to plan technology investments, govern risk, manage delivery and achieve measurable value.",
  support:
    "We support career development through instructor-led learning and certification preparation, and support organisations through executive education, programme advisory, governance assessments, operational improvement and enterprise system transformation. Our approach connects internationally recognised frameworks with practical business and institutional realities.",
  approach:
    "Each engagement begins with business outcomes and ends with actionable outputs. Clients should understand what is being delivered, who is responsible, what evidence demonstrates progress and how benefits will be measured.",
  leadership:
    "Leadership biographies, qualifications and project references will be published here once they are approved. This page does not list people or endorsements that have not been confirmed.",
};
