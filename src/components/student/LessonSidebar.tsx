import { CourseLessonOutline } from "@/components/student/CourseLessonOutline";
import type { ModuleOutline } from "@/lib/server/lessons";

export function LessonSidebar({
  courseTitle,
  courseSlug,
  modules,
  currentLessonId,
}: {
  courseTitle: string;
  courseSlug: string;
  modules: ModuleOutline[];
  currentLessonId: string;
}) {
  return (
    <nav className="lms-contents" aria-label="Course modules">
      <h3 className="lms-contents-title">Modules</h3>
      <p className="lms-contents-kicker">{courseTitle}</p>
      <div className="lms-contents-body">
        <CourseLessonOutline
          courseSlug={courseSlug}
          modules={modules}
          currentLessonId={currentLessonId}
        />
      </div>
    </nav>
  );
}
