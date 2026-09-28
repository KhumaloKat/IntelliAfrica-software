import type { Course } from "@/lib/data";

type TargetAudienceProps = {
  course: Course;
};

export function TargetAudience({ course }: TargetAudienceProps) {
  return (
    <section className="course-section" aria-labelledby="audience-heading">
      <h2 id="audience-heading">Who Is This Course For?</h2>
      <ul className="course-list">
        {course.targetAudience.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
