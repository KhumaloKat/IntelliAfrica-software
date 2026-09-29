export const platformPages = [
  {
    slug: "azure",
    platform: "Azure",
    theme: "azure",
    kicker: "Microsoft Azure",
    title: "Train on Azure, one course after another",
    lede: "Start with the platform, then administration, architecture, and AI services. These Intelliafrica courses follow that order. They are not an official Microsoft programme and do not award a Microsoft certification.",
    image: "/images/platforms/azure.webp",
    boardTitle: "How the Azure courses fit together",
    boardCopy:
      "Foundations is the subscription, the portal, and the core services. Intermediate is day-to-day administration and the AI services an application can call. Advanced is architecture: shaping a workload and explaining the trade-offs. Every Azure course on this page sits in one of those tiers.",
    order: [
      "azure-fundamentals",
      "azure-cloud-administration",
      "azure-architecture",
      "azure-ai-services",
    ],
  },
  {
    slug: "aws",
    platform: "AWS",
    theme: "aws",
    kicker: "Amazon Web Services",
    title: "Train on AWS, one course after another",
    lede: "Start with the platform, then architecture, delivery, and solution design. These Intelliafrica courses follow that order. They are not an official AWS programme and do not award an AWS certification.",
    image: "/images/platforms/aws.webp",
    boardTitle: "How the AWS courses fit together",
    boardCopy:
      "Foundations is the account, identity, and the first services. Intermediate covers how an application is designed on AWS and how a change is delivered. Advanced is solutions architecture: assembling a multi-service design and reviewing the trade-offs. Every AWS course on this page sits in one of those tiers.",
    order: [
      "aws-cloud-fundamentals",
      "aws-cloud-architecture",
      "aws-devops",
      "aws-solutions-architecture",
    ],
  },
  {
    slug: "google-cloud",
    platform: "Google Cloud",
    theme: "google",
    kicker: "Google Cloud",
    title: "Train on Google Cloud, one course after another",
    lede: "Start with the platform, then infrastructure, then data and AI. These Intelliafrica courses follow that order. They are not an official Google programme and do not award a Google certification.",
    image: "/images/platforms/google-cloud.webp",
    boardTitle: "How the Google Cloud courses fit together",
    boardCopy:
      "Foundations is projects, identity, and the core services. Intermediate moves into infrastructure operations, then into data and AI workloads in that project. Later courses assume you can already place a workload in a project. Every Google Cloud course on this page sits in one of those tiers.",
    order: [
      "google-cloud-fundamentals",
      "google-cloud-infrastructure",
      "google-cloud-data-and-ai",
    ],
  },
] as const;

export type PlatformPageConfig = (typeof platformPages)[number];

export function getPlatformPage(slug: string) {
  return platformPages.find((page) => page.slug === slug);
}
