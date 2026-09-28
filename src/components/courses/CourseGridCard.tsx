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
      imageAlt={`${course.title} — ${course.category}`}
      badge={course.platform || course.category}
      href={`/courses/${course.slug}`}
      ctaLabel="View course"
    >
      <ul className="cloud-card-meta">
        <li>{course.category}</li>
        {course.level ? <li>{course.level}</li> : null}
        {course.durationLabel ? <li>{course.durationLabel}</li> : null}
      </ul>
    </UiCard>
  );
}
