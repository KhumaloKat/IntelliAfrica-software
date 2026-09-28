import type { Course } from "@/lib/data";
import { CoursePreviewVideo } from "@/components/courses/CoursePreviewVideo";

type CourseOverviewProps = {
  course: Course;
};

export function CourseOverview({ course }: CourseOverviewProps) {
  return (
    <section className="course-section" aria-labelledby="course-overview-heading">
      <h2 id="course-overview-heading">Course Overview</h2>
      <p>{course.overview}</p>
      <p>{course.description}</p>
      <CoursePreviewVideo videoUrl={course.previewVideoUrl} />
    </section>
  );
}
