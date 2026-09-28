import type { Course } from "@/lib/data";

type CourseRequirementsProps = {
  course: Course;
};

export function CourseRequirements({ course }: CourseRequirementsProps) {
  return (
    <section className="course-section" aria-labelledby="requirements-heading">
      <h2 id="requirements-heading">Prerequisites</h2>
      <p>
        These are suggested starting points, not official institutional entry
        requirements.
      </p>
      <ul className="course-list">
        {course.requirements.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
