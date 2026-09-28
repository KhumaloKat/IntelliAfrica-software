import { UiCard } from "@/components/ui/UiCard";
import type { Course } from "@/lib/data";

type CourseGridCardProps = {
  course: Course;
};

export function CourseGridCard({ course }: CourseGridCardProps) {
  return (
    <UiCard
      title={course.title}
      description={course.shortDescription}
      image={course.image}
      imageAlt=""
      badge={course.category}
      href={`/courses/${course.slug}`}
      ctaLabel="View Course"
    />
  );
}
