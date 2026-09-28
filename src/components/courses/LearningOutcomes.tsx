import type { Course } from "@/lib/data";

type LearningOutcomesProps = {
  course: Course;
};

export function LearningOutcomes({ course }: LearningOutcomesProps) {
  return (
    <section className="course-section" aria-labelledby="learning-outcomes-heading">
      <h2 id="learning-outcomes-heading">Learning Outcomes</h2>
      <p>
        After working through this course, learners should be able to:
      </p>
      <ul className="course-list">
        {course.learningOutcomes.map((outcome) => (
          <li key={outcome}>{outcome}</li>
        ))}
      </ul>
    </section>
  );
}
