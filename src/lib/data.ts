export type {
  Course,
  CourseMaterial,
  CourseModule,
} from "@/lib/courses";

export const site = {
  name: "IntelliAfrica GeoElevate",
  shortName: "IntelliAfrica",
  tagline: "Drones | GIS | Spatial solutions",
  description:
    "IntelliAfrica GeoElevate is a South African geospatial company delivering drone mapping, ArcGIS and GIS services, asset management, Esri-aligned training, and enterprise spatial solutions for government and industry.",
};

export const contactInfo = {
  phone: "+27 83 284 9549",
  email: "info@cxi-africa.com",
  address: "777 14th Rd, Noordwyk, Midrand, 1687",
  longitude: 28.1355,
  latitude: -25.9419,
  website: "www.intelliafricadrone.co.za",
  socials: {
    facebook: "https://www.facebook.com/cxiaXR",
    instagram: "https://www.instagram.com/cxi_africa/",
    linkedin: "https://www.linkedin.com/in/cxi-africa-00a65120b/",
  },
};

export const focusAreas = [
  {
    id: "cloud",
    icon: "fa-cloud",
    title: "Cloud platforms",
    summary: "AWS, Azure, and Google Cloud foundations",
    detail:
      "Courses start with how public cloud services are organised, then move into compute, storage, networking, and architecture on AWS, Microsoft Azure, and Google Cloud. Those names describe the technology taught. They are not a claim of official partnership.",
    topics: ["Accounts and core services", "Architecture and design review", "Day-to-day administration"],
  },
  {
    id: "ai",
    icon: "fa-lightbulb-o",
    title: "AI and data",
    summary: "Machine learning, analytics, and engineering",
    detail:
      "Study covers AI systems, machine learning, generative models, and computer vision, including how teams evaluate them. Data courses follow ingestion, databases, pipelines, and analytics on cloud platforms.",
    topics: ["Machine learning and generative AI", "Data engineering and pipelines", "Analytics and cloud databases"],
  },
  {
    id: "delivery",
    icon: "fa-cogs",
    title: "DevOps",
    summary: "Pipelines, automation, and containers",
    detail:
      "Delivery practice for teams that build and run cloud software: workflows, continuous integration, infrastructure described in code, and containers.",
    topics: ["CI/CD and release habits", "Infrastructure as code", "Automation and containers"],
  },
  {
    id: "security",
    icon: "fa-shield",
    title: "Security and cost",
    summary: "Identity, operations, and FinOps",
    detail:
      "Security courses cover identity, architecture boundaries, and routine operations. FinOps courses cover cost visibility, allocation, and optimisation. Completing a course does not award a vendor certification.",
    topics: ["Identity and access", "Secure architecture and operations", "Budgets, tagging, and cost choices"],
  },
];

export const applications = [
  {
    slug: "cloud-platforms",
    title: "Cloud Platforms",
    category: "Cloud",
    image: "/images/landing/cloud-platforms.webp",
    shortDescription:
      "Training on AWS, Microsoft Azure, and Google Cloud, from foundations through architecture.",
  },
  {
    slug: "ai",
    title: "Artificial Intelligence",
    category: "AI",
    image: "/images/landing/ai-and-data.webp",
    shortDescription:
      "AI systems, machine learning, generative models, and how teams evaluate them.",
  },
  {
    slug: "data",
    title: "Data and Analytics",
    category: "Data",
    image: "/images/landing/ai-and-data.webp",
    shortDescription:
      "Data engineering, pipelines, databases, and analytics on cloud platforms.",
  },
  {
    slug: "devops",
    title: "DevOps and Automation",
    category: "DevOps",
    image: "/images/landing/devops.webp",
    shortDescription:
      "Delivery workflows, infrastructure as code, automation, and containers.",
  },
  {
    slug: "security",
    title: "Cloud Security",
    category: "Security",
    image: "/images/landing/security.webp",
    shortDescription:
      "Identity, secure architecture, and day-to-day cloud security operations.",
  },
  {
    slug: "finops",
    title: "FinOps",
    category: "FinOps",
    image: "/images/cloud/analytics.jpg",
    shortDescription:
      "Cloud cost visibility, allocation, and optimisation without a certification claim.",
  },
];

export const enquirySubjects = [
  "Request a Proposal",
  "GIS / ArcGIS Services",
  "Drone Mapping",
  "Esri Training",
  "Municipal / Tender Enquiry",
  "Enterprise GIS",
  "Partnership / Consortium",
  "Academy Login Support",
  "General Enquiry",
] as const;

export const aboutContent = {
  eyebrow: "About us",
  title: "Leading geospatial innovation for a better South Africa",
  intro:
    "GeoElevate is the drones, GIS and spatial-solutions division of IntelliAfrica. We help government and industry plan, build and sustain critical infrastructure using drone capture, ArcGIS workflows, asset registers and professional training.",
  sections: [
    {
      title: "Who we are",
      body: "Based in Midrand, we combine aerial survey, enterprise GIS, water and utilities intelligence, and a learning academy. The drone practice and the geospatial practice are designed to bid and deliver together.",
    },
    {
      title: "What we deliver",
      body: "Drone mapping and inspections, GIS and ArcGIS enterprise systems, utility network and asset management, water and sanitation GIS, environmental and land management, Esri certification preparation, and GIS licensing support through authorised commercial partners where a tender requires it.",
    },
    {
      title: "How we work with Esri technology",
      body: "Esri and ArcGIS are trademarks of Esri. We train and implement ArcGIS Pro, ArcGIS Online, ArcGIS Enterprise and related APIs. Official Esri partner, authorised-training or licence-resale status is confirmed in each proposal and bid pack — not assumed from this website.",
    },
    {
      title: "Public sector",
      body: "Municipal GIS strategies, web GIS portals, Enterprise GIS support, training RFQs and water/asset GIS programmes are the procurements this business unit is built for. We bid as lead, specialist or consortium member.",
    },
    {
      title: "Academy",
      body: "The learning space on this site remains available for scheduled courses. Completing a GeoElevate course does not by itself issue an Esri Technical Certification or a QCTO occupational award unless the cohort documentation says so.",
    },
  ],
};

export const platforms = [
  {
    id: "aws",
    name: "AWS",
    title: "Amazon Web Services",
    summary:
      "Training on AWS accounts, core services, architecture, and delivery workflows.",
    topics: ["Fundamentals", "Architecture", "Solutions design", "DevOps"],
    href: "/platforms/aws",
  },
  {
    id: "azure",
    name: "Azure",
    title: "Microsoft Azure",
    summary:
      "Training on Azure subscriptions, administration, architecture, and AI services.",
    topics: ["Fundamentals", "Administration", "Architecture", "AI services"],
    href: "/platforms/azure",
  },
  {
    id: "google-cloud",
    name: "Google Cloud",
    title: "Google Cloud",
    summary:
      "Training on Google Cloud projects, infrastructure, and data and AI placement.",
    topics: ["Fundamentals", "Infrastructure", "Data", "AI"],
    href: "/platforms/google-cloud",
  },
] as const;

export const topicGroups = {
  aiData: [
    { title: "Artificial Intelligence", text: "Vocabulary, limits, and responsible use of AI systems.", href: "/courses/artificial-intelligence-fundamentals" },
    { title: "Machine Learning", text: "Problem framing, data, training, and evaluation.", href: "/courses/machine-learning-fundamentals" },
    { title: "Generative AI", text: "Prompts, retrieval, and review of generated output.", href: "/courses/generative-ai" },
    { title: "Data Engineering", text: "Ingestion, models, pipelines, and quality.", href: "/courses/data-engineering" },
    { title: "Data Analytics", text: "Metrics, dashboards, and decisions grounded in data.", href: "/courses/data-analytics" },
    { title: "Computer Vision", text: "Image tasks, labels, and evaluation.", href: "/courses/computer-vision" },
    { title: "AI Engineering", text: "Interfaces, evaluation, and operating AI features.", href: "/courses/ai-engineering" },
  ],
  engineering: [
    { title: "Cloud Infrastructure", text: "Compute, storage, and virtual networks.", href: "/courses/cloud-infrastructure-fundamentals" },
    { title: "DevOps", text: "Flow of change, environments, and feedback.", href: "/courses/devops-fundamentals" },
    { title: "Automation", text: "Repeatable operations with accountable identity.", href: "/courses/cloud-automation" },
    { title: "Containers", text: "Images, registries, and orchestrated runtime.", href: "/courses/containerization" },
    { title: "Infrastructure as Code", text: "Reviewed desired state instead of one-off edits.", href: "/courses/infrastructure-as-code" },
  ],
  security: [
    { title: "Identity", text: "People, workloads, and least privilege.", href: "/courses/identity-and-access-management" },
    { title: "Security", text: "Shared responsibility and cloud controls.", href: "/courses/cloud-security-fundamentals" },
    { title: "Governance", text: "Boundaries, data flow, and residual risk.", href: "/courses/secure-cloud-architecture" },
    { title: "Operations", text: "Signals, triage, and operating rhythm.", href: "/courses/cloud-security-operations" },
  ],
};

export const pathwaySteps = [
  { title: "Assess", text: "Choose a role or a gap, then start from the matching foundations course." },
  { title: "Learn", text: "Work through outcomes, modules, and the technologies named on the course." },
  { title: "Practice", text: "Apply the workflow in exercises and, where enrolled, in lesson material." },
  { title: "Prepare", text: "Use the curriculum as preparation. Vendor exams are separate unless a cohort states otherwise." },
  { title: "Validate", text: "Check understanding against the learning outcomes. This site does not issue an accredited award by default." },
  { title: "Advance", text: "Move along a learning path into architecture, engineering, security, or cost." },
];

export const featuredCourseSlugs = [
  "cloud-computing-fundamentals",
  "aws-cloud-fundamentals",
  "azure-fundamentals",
  "google-cloud-fundamentals",
  "artificial-intelligence-fundamentals",
  "devops-fundamentals",
];
