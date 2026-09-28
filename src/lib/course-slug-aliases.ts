export const courseSlugAliases: Record<string, string> = {
  "multispectral-imaging-for-precision-agriculture":
    "multispectral-imaging-precision-agriculture",
  "mapping-surveying": "mapping-and-surveying",
  "powerline-solar-inspection": "powerline-and-solar-inspection",
  "surveillance-monitoring": "surveillance-and-monitoring",
  "drone-technical-engineering-maintenance":
    "drone-technical-engineering-and-maintenance",
  "computer-vision-drone-control": "computer-vision-based-drone-control",
  "drone-light-show-skybrush": "drone-light-show",
  "real-estate-inspection": "real-estate-infrastructure-inspection",
};

export function resolveCourseSlug(slug: string) {
  return courseSlugAliases[slug] ?? slug;
}
