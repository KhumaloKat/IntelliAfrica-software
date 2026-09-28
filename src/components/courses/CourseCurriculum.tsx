import type { Course } from "@/lib/data";
import { Accordion } from "@/components/ui/Accordion";

type CourseCurriculumProps = {
  course: Course;
};

export function CourseCurriculum({ course }: CourseCurriculumProps) {
  return (
    <section className="course-section" aria-labelledby="curriculum-heading">
      <h2 id="curriculum-heading">Course Curriculum</h2>
      <p>
        The curriculum is organised into modules. Lesson content will be
        delivered in a later learning platform phase.
      </p>
      <Accordion
        items={course.modules.map((module, index) => ({
          id: `${course.slug}-module-${index + 1}`,
          title: module.title,
          last: index === course.modules.length - 1,
          content: (
            <ul className="course-list">
              {module.lessons.map((lesson) => (
                <li key={lesson}>{lesson}</li>
              ))}
            </ul>
          ),
        }))}
      />
    </section>
  );
}
