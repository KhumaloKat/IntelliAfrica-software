import type { CourseProgressSummary } from "@/lib/server/lessons";

export function CourseProgressBar({
  progress,
}: {
  progress: CourseProgressSummary;
}) {
  return (
    <div className="lms-progress">
      <div className="lms-progress-copy">
        <strong>{progress.percent}% Complete</strong>
        <span>
          {progress.completedLessons} of {progress.totalLessons} lessons
        </span>
      </div>
      <div
        className="lms-progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress.percent}
        aria-label="Course progress"
      >
        <div
          className="lms-progress-fill"
          style={{ width: `${progress.percent}%` }}
        />
      </div>
    </div>
  );
}
