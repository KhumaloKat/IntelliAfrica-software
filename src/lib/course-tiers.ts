export const COURSE_TIERS = ["Foundations", "Intermediate", "Advanced"] as const;

export function groupCoursesByTier<T extends { level: string }>(courses: T[]) {
  const known = new Set<string>(COURSE_TIERS);
  const groups: { level: string; courses: T[] }[] = COURSE_TIERS.map((level) => ({
    level,
    courses: courses.filter((course) => course.level === level),
  })).filter((group) => group.courses.length > 0);

  const extraLevels = [
    ...new Set(courses.map((course) => course.level).filter((level) => level && !known.has(level))),
  ];
  for (const level of extraLevels) {
    groups.push({
      level,
      courses: courses.filter((course) => course.level === level),
    });
  }

  return groups;
}
