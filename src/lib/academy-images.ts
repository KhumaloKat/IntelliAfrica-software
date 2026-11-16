export const academyImages: Record<string, string> = {
  "ai-business-and-project-management": "/institute/academy-ai-business.jpg",
  "project-programme-and-portfolio-management": "/institute/academy-project.jpg",
  "agile-scrum-and-software-delivery": "/institute/academy-agile.jpg",
  "ict-governance-and-service-management": "/institute/academy-ict.jpg",
  "ai-law-ethics-and-governance": "/institute/academy-ai-law.jpg",
  "lean-six-sigma-and-quality": "/institute/academy-lean.jpg",
  "sage-erp-and-business-systems": "/institute/academy-erp.jpg",
  "cybersecurity-and-digital-risk": "/institute/academy-cyber.jpg",
  "digital-intelligence-and-brand-protection": "/institute/academy-digital.jpg",
  "business-analysis-and-product-management": "/institute/academy-ba.jpg",
  "enterprise-technology-leadership": "/institute/academy-enterprise.jpg",
  "executive-leadership-and-corporate-governance": "/institute/academy-executive.jpg",
  "sas-analytics": "/institute/academy-sas.jpg",
};

export function academyImage(slug: string) {
  return academyImages[slug] ?? "/institute/home-training.jpg";
}
