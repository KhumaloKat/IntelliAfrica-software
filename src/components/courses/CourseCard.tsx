import { UiCard } from "@/components/ui/UiCard";
import type { Course } from "@/lib/data";

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="item">
      <UiCard
        title={course.title}
        description={course.shortDescription}
        image={course.image}
        imageAlt=""
        badge={course.platform || course.category}
        href={`/courses/${course.slug}`}
        ctaLabel="View Course"
      />
    </div>
  );
}
