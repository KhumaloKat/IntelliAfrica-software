import Link from "next/link";
import type { ModuleOutline } from "@/lib/server/lessons";

export function CourseLessonOutline({
  courseSlug,
  modules,
  currentLessonId,
}: {
  courseSlug: string;
  modules: ModuleOutline[];
  currentLessonId?: string | null;
}) {
  if (modules.length === 0) {
    return <p>No published lessons are available in this course yet.</p>;
  }

  return (
    <ol className="lms-module-list">
      {modules.map((module) => {
        const containsCurrent = module.lessons.some(
          (lesson) => lesson.id === currentLessonId,
        );

        return (
          <li key={module.id}>
            <details className="lms-module" open={containsCurrent || !currentLessonId}>
              <summary>
                <h4>{module.title}</h4>
              </summary>
              <ul>
                {module.lessons.map((lesson) => {
                  const href = `/student/courses/${courseSlug}/lessons/${lesson.id}`;
                  const isCurrent = lesson.id === currentLessonId;
                  return (
                    <li
                      key={lesson.id}
                      className={`lms-lesson-item${lesson.completed ? " is-complete" : ""}${isCurrent ? " is-current" : ""}`}
                    >
                      <Link href={href}>
                        <span className="lms-lesson-marker" aria-hidden="true">
                          {lesson.completed ? "✓" : isCurrent ? "→" : "○"}
                        </span>
                        <span>{lesson.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </details>
          </li>
        );
      })}
    </ol>
  );
}
