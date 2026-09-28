export type {
  Course,
  CourseMaterial,
  CourseModule,
} from "@/lib/courses";

export const site = {
  name: "Intelliafrica Cloud & AI",
  shortName: "Intelliafrica",
  tagline: "Cloud & AI courses and professional training",
  description:
    "Intelliafrica Cloud & AI is a professional training platform for cloud computing, artificial intelligence, data, DevOps, security, and FinOps.",
};

export const contactInfo = {
  phone: "+27 83 284 9549",
  email: "info@cxi-africa.com",
  address: "777 14th Rd, Noordwyk, Midrand, 1687",
  website: "www.intelliafricadrone.co.za",
  socials: {
    facebook: "https://www.facebook.com/cxiaXR",
    instagram: "https://www.instagram.com/cxi_africa/",
    linkedin: "https://www.linkedin.com/in/cxi-africa-00a65120b/",
  },
};

export const enquirySubjects = [
  "Course Enquiry",
  "Cloud Training",
  "AI Training",
  "Enterprise Training",
  "Government Training",
  "Partnership",
  "General Enquiry",
] as const;

export const aboutContent = {
  eyebrow: "Cloud & AI academy",
  title: "About Intelliafrica Cloud & AI",
  intro:
    "Intelliafrica Cloud & AI trains professionals to design, build, and operate cloud and AI systems. The public catalogue is organised around cloud platforms, data, machine learning, delivery, security, and cost.",
  sections: [
    {
      title: "Who we are",
      body: "Intelliafrica provides technology training from Midrand, South Africa. This website is the course catalogue, enrolment path, and learning space for that training.",
    },
    {
      title: "What we teach",
      body: "Courses cover cloud fundamentals, Amazon Web Services, Microsoft Azure, Google Cloud, artificial intelligence, machine learning, data engineering, analytics, DevOps, cloud security, and FinOps. Vendor names describe the technology being taught. They are not a claim of official partnership or accredited certification.",
    },
    {
      title: "How learning is structured",
      body: "A suggested path is Assess, Learn, Practice, Prepare, Validate, and Advance. Each course lists outcomes, modules, and starting requirements. Cohort length and fees are confirmed when a class is scheduled.",
    },
    {
      title: "Enterprise and government training",
      body: "Organisations can enquire about group training. The contact form records the request. A private academy, custom cohort, or public-sector programme is scoped in that conversation rather than assumed on this website.",
    },
    {
      title: "Careers",
      body: "Learning paths suggest a sequence of courses for roles such as cloud engineer, data engineer, and AI engineer. They are study routes, not job guarantees or professional licences.",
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
    href: "/courses?platform=AWS",
  },
  {
    id: "azure",
    name: "Azure",
    title: "Microsoft Azure",
    summary:
      "Training on Azure subscriptions, administration, architecture, and AI services.",
    topics: ["Fundamentals", "Administration", "Architecture", "AI services"],
    href: "/courses?platform=Azure",
  },
  {
    id: "google-cloud",
    name: "Google Cloud",
    title: "Google Cloud",
    summary:
      "Training on Google Cloud projects, infrastructure, and data and AI placement.",
    topics: ["Fundamentals", "Infrastructure", "Data", "AI"],
    href: "/courses?platform=Google%20Cloud",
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
