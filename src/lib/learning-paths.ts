export type LearningPathDefinition = {
  slug: string;
  title: string;
  summary: string;
  skills: string[];
  progression: string[];
  courseSlugs: string[];
};

export const learningPaths: LearningPathDefinition[] = [
  {
    slug: "cloud-engineer",
    title: "Cloud Engineer",
    summary:
      "Build and operate cloud infrastructure, starting with shared concepts and then a platform plus automation.",
    skills: ["Cloud infrastructure", "Identity", "Networking", "Automation"],
    progression: ["Foundations", "Platform practice", "Automation", "Operations"],
    courseSlugs: [
      "cloud-computing-fundamentals",
      "cloud-infrastructure-fundamentals",
      "aws-cloud-fundamentals",
      "devops-fundamentals",
      "containerization",
    ],
  },
  {
    slug: "cloud-architect",
    title: "Cloud Architect",
    summary:
      "Learn to shape designs, compare platforms, and review trade-offs before specialising in one ecosystem.",
    skills: ["Architecture", "Trade-offs", "Security boundaries", "Platform design"],
    progression: ["Architecture basics", "Platform depth", "Security", "Design review"],
    courseSlugs: [
      "cloud-architecture-fundamentals",
      "aws-cloud-architecture",
      "azure-architecture",
      "secure-cloud-architecture",
    ],
  },
  {
    slug: "devops-engineer",
    title: "DevOps Engineer",
    summary:
      "Practise delivery flow, pipelines, infrastructure as code, and containers used by platform teams.",
    skills: ["CI/CD", "Infrastructure as code", "Containers", "Automation"],
    progression: ["DevOps basics", "Pipelines", "Infrastructure code", "Runtime"],
    courseSlugs: [
      "devops-fundamentals",
      "cicd",
      "infrastructure-as-code",
      "cloud-automation",
      "containerization",
    ],
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    summary:
      "Move from AI vocabulary to engineering practices for features that call models in the cloud.",
    skills: ["AI systems", "Evaluation", "APIs", "Cloud hosting"],
    progression: ["AI foundations", "Generative systems", "Engineering", "Cloud placement"],
    courseSlugs: [
      "artificial-intelligence-fundamentals",
      "machine-learning-fundamentals",
      "generative-ai",
      "ai-engineering",
      "ai-applications-in-the-cloud",
    ],
  },
  {
    slug: "data-engineer",
    title: "Data Engineer",
    summary:
      "Follow data from sources through pipelines and cloud databases into analytical platforms.",
    skills: ["Pipelines", "Databases", "Data quality", "Analytics platforms"],
    progression: ["Analytics literacy", "Engineering", "Pipelines", "Scale"],
    courseSlugs: [
      "data-analytics",
      "data-engineering",
      "data-pipelines",
      "cloud-databases",
      "big-data-and-cloud-analytics",
    ],
  },
  {
    slug: "machine-learning-engineer",
    title: "Machine Learning Engineer",
    summary:
      "Study the learning workflow, vision tasks, and the engineering needed to run models as software.",
    skills: ["Machine learning", "Evaluation", "Computer vision", "Deployment"],
    progression: ["Learning workflow", "Applied vision", "Engineering", "Cloud applications"],
    courseSlugs: [
      "machine-learning-fundamentals",
      "computer-vision",
      "ai-engineering",
      "ai-applications-in-the-cloud",
    ],
  },
  {
    slug: "cloud-security-engineer",
    title: "Cloud Security Engineer",
    summary:
      "Start with shared responsibility, then identity, architecture, and security operations.",
    skills: ["Identity", "Secure design", "Logging", "Operations"],
    progression: ["Security foundations", "Access", "Architecture", "Operations"],
    courseSlugs: [
      "cloud-security-fundamentals",
      "identity-and-access-management",
      "secure-cloud-architecture",
      "cloud-security-operations",
    ],
  },
  {
    slug: "solutions-architect",
    title: "Solutions Architect",
    summary:
      "Combine architecture fundamentals with a deep platform course and a design-review practice.",
    skills: ["Solution design", "AWS or Azure depth", "Communication", "Trade-offs"],
    progression: ["Fundamentals", "Architecture", "Platform solution", "Review"],
    courseSlugs: [
      "cloud-architecture-fundamentals",
      "aws-solutions-architecture",
      "azure-architecture",
      "google-cloud-infrastructure",
    ],
  },
  {
    slug: "cloud-administrator",
    title: "Cloud Administrator",
    summary:
      "Operate a cloud estate: platform administration, access, and cost visibility.",
    skills: ["Administration", "Access", "Monitoring", "Cost visibility"],
    progression: ["Platform basics", "Administration", "Identity", "Cost"],
    courseSlugs: [
      "azure-fundamentals",
      "azure-cloud-administration",
      "identity-and-access-management",
      "cloud-cost-management",
    ],
  },
  {
    slug: "finops-practitioner",
    title: "FinOps Practitioner",
    summary:
      "Learn the shared practice of cloud cost, then the mechanics of bills and optimisation proposals.",
    skills: ["Cost visibility", "Allocation", "Optimisation", "Stakeholder communication"],
    progression: ["FinOps language", "Bill mechanics", "Optimisation", "Operating cadence"],
    courseSlugs: [
      "finops-fundamentals",
      "cloud-cost-management",
      "cloud-cost-optimization",
    ],
  },
];
