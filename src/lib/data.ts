export type {
  Course,
  CourseMaterial,
  CourseModule,
} from "@/lib/courses";

export type ApplicationArea = {
  slug: string;
  title: string;
  shortDescription: string;
  image: string;
  category: string;
};

export type FocusArea = {
  id: string;
  icon: string;
  title: string;
  summary: string;
};

export const site = {
  name: "IntelliAfrica",
  tagline: "Drone Training, Applications & IT Solutions",
  description:
    "IntelliAfrica is a professional drone technology and training platform delivering practical skills, industry applications, and IT solutions.",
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

export const heroVideo = "/videos/video.mp4";
export const factsVideo =
  "https://res.cloudinary.com/ye9luiag/video/upload/v1788772882/intelli.mp4";

export const aboutContent = {
  eyebrow: "Drone Academy & IT Solutions",
  title: "About IntelliAfrica",
  intro:
    "IntelliAfrica is a professional drone technology and training platform. We focus on practical drone operations, industry applications, and IT solutions that support real-world technical work.",
  paragraphs: [
    "The academy is built around professional drone applications rather than generic classroom theory. Training emphasises practical skills across agriculture, mapping, inspection, surveillance, engineering, and computer vision.",
    "IntelliAfrica also provides IT solutions alongside training. The platform connects drone systems, data, and operational technology so learners and organisations can work with emerging aerial technology in a structured, professional setting.",
    "Course content on this website is presented for public information. Programme details will continue to be refined as the training platform develops.",
  ],
};

export const trainingAreas = [
  {
    id: "drone-training",
    title: "Drone Training",
    description:
      "Professional training in drone operations, safety, mission planning, and practical field skills.",
    icon: "fa-paper-plane",
    href: "/courses",
    ctaLabel: "View Courses",
  },
  {
    id: "applications",
    title: "Applications",
    description:
      "Industry use cases across agriculture, mapping, inspection, surveillance, engineering, and vision systems.",
    icon: "fa-cogs",
    href: "/#applications",
    ctaLabel: "Explore Applications",
  },
  {
    id: "it-solutions",
    title: "IT Solutions",
    description:
      "Technology services that connect drone systems, data, and operational software for professional work.",
    icon: "fa-laptop",
    href: "/about",
    ctaLabel: "Learn More",
  },
];

export const applications: ApplicationArea[] = [
  {
    slug: "agriculture",
    title: "Agriculture",
    category: "Agriculture",
    image: "/course-01.jpg",
    shortDescription:
      "Drone operations that support crop monitoring, field assessment, and agricultural planning.",
  },
  {
    slug: "mapping-surveying",
    title: "Mapping & Surveying",
    category: "Survey",
    image: "/op3.png",
    shortDescription:
      "Aerial mapping, mission planning, and geospatial capture for professional survey work.",
  },
  {
    slug: "infrastructure-inspection",
    title: "Infrastructure Inspection",
    category: "Inspection",
    image: "/operation.png",
    shortDescription:
      "Structured inspection of built assets, energy infrastructure, and operational sites.",
  },
  {
    slug: "surveillance-security",
    title: "Surveillance & Security",
    category: "Security",
    image: "/course-08.png",
    shortDescription:
      "Observation and monitoring applications for security, awareness, and operational oversight.",
  },
  {
    slug: "engineering-maintenance",
    title: "Engineering & Maintenance",
    category: "Engineering",
    image: "/course-04.jpg",
    shortDescription:
      "Platform engineering, systems knowledge, and maintenance practice for drone operations.",
  },
  {
    slug: "computer-vision-ai",
    title: "Computer Vision & AI",
    category: "Vision & AI",
    image: "/course-09.png",
    shortDescription:
      "Intelligent perception, tracking, and computer vision methods for drone systems.",
  },
];

export const focusAreas: FocusArea[] = [
  {
    id: "applications",
    icon: "fa-paper-plane",
    title: "Drone Applications",
    summary: "Industry-focused operational use cases",
  },
  {
    id: "training",
    icon: "fa-cogs",
    title: "Practical Training",
    summary: "Hands-on technical and operational skills",
  },
  {
    id: "industry",
    icon: "fa-briefcase",
    title: "Industry Skills",
    summary: "Capabilities aligned to professional work",
  },
  {
    id: "technology",
    icon: "fa-lightbulb-o",
    title: "Emerging Technology",
    summary: "Vision, sensing, and intelligent systems",
  },
];

export function getApplicationBySlug(slug: string) {
  return applications.find((application) => application.slug === slug);
}
