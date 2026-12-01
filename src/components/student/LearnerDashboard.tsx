import Link from "next/link";
import type { LearnerWorkspace } from "@/lib/server/learner-portal";

const assessmentLabel = {
  "not-started": "Not started",
  "in-progress": "In progress",
  passed: "Passed",
  "not-passed": "Not passed",
} as const;

function firstName(name: string) {
  return name.split(/\s+/).filter(Boolean)[0] || "there";
}

function programmeStatus(status: string) {
  if (status === "COMPLETED") {
    return "Completed";
  }
  if (status === "CANCELLED") {
    return "Inactive";
  }
  return "In progress";
}

export function LearnerDashboard({
  name,
  workspace,
  demo,
  justEnrolled,
}: {
  name: string;
  workspace: LearnerWorkspace;
  demo: boolean;
  justEnrolled: boolean;
}) {
  const { programme, modules, assessments, certificates } = workspace;
  const nextLesson = modules.flatMap((module) => module.lessons).find((lesson) => !lesson.completed);
  const continueHref = nextLesson?.href ?? (programme ? `/student/courses/${programme.slug}` : null);

  return (
    <div className="lp-dash">
      {demo ? (
        <p className="lp-banner" role="status">
          This is a sample view so you can see how a programme looks. It is not your enrolment.
        </p>
      ) : null}
      {justEnrolled && !demo ? (
        <p className="lp-banner" role="status">
          You are enrolled. Open your programme below to start the next lesson.
        </p>
      ) : null}

      <header className="lp-welcome">
        <p className="lp-hello">Hello, {firstName(name)}</p>
        <p className="lp-lead">
          {programme
            ? "Your programme, lessons and progress are on this page."
            : "When you are enrolled, your programme will appear here."}
        </p>
      </header>

      {programme ? (
        <section className="lp-panel lp-hero" aria-labelledby="programme-heading">
          <p className="lp-kicker">{programmeStatus(programme.status)}</p>
          <h2 id="programme-heading">{programme.title}</h2>
          <p className="lp-progress-label">
            {programme.completedLessons} of {programme.totalLessons} lessons complete · {programme.progressPercent}%
          </p>
          <div className="lp-bar" aria-hidden="true">
            <span style={{ width: `${programme.progressPercent}%` }} />
          </div>
          {nextLesson ? <p className="lp-next">Next lesson: {nextLesson.title}</p> : null}
          {demo || !continueHref ? null : (
            <Link className="lp-cta" href={continueHref}>
              {nextLesson ? "Continue" : "Open programme"}
            </Link>
          )}
        </section>
      ) : (
        <section className="lp-panel lp-hero" aria-labelledby="empty-heading">
          <h2 id="empty-heading">No programme yet</h2>
          <p>You can browse what IntelliAfrica offers. Access to lessons is added after you are enrolled.</p>
          <ol className="lp-steps">
            <li>Look at the programmes on the academy page.</li>
            <li>Ask IntelliAfrica to enrol you, or wait if you have already applied.</li>
            <li>Come back here — your course and Continue button will show on this page.</li>
          </ol>
          <div className="lp-actions">
            <Link className="lp-cta" href="/learners">
              Browse programmes
            </Link>
            <Link className="lp-cta-secondary" href="/contact">
              Ask about enrolment
            </Link>
          </div>
        </section>
      )}

      {modules.length > 0 ? (
        <section className="lp-panel" aria-labelledby="modules-heading">
          <h2 id="modules-heading">Lessons</h2>
          {modules.map((module) => (
            <div key={module.id} className="lp-module">
              <h3>{module.title}</h3>
              {module.lessons.length === 0 ? (
                <p>No lessons in this module yet.</p>
              ) : (
                <ul>
                  {module.lessons.map((lesson) => (
                    <li key={lesson.id}>
                      {demo ? (
                        <span className="lp-lesson-title">{lesson.title}</span>
                      ) : (
                        <Link href={lesson.href}>{lesson.title}</Link>
                      )}
                      <span className={lesson.completed ? "lp-done" : undefined}>
                        {lesson.completed ? "Done" : "To do"}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      ) : null}

      {assessments.length > 0 ? (
        <section className="lp-panel" aria-labelledby="assessments-heading">
          <h2 id="assessments-heading">Quizzes</h2>
          <ul className="lp-assessments">
            {assessments.map((item) => (
              <li key={item.id}>
                {demo ? (
                  <span className="lp-lesson-title">{item.title}</span>
                ) : (
                  <Link href={item.href}>{item.title}</Link>
                )}
                <span>
                  {item.lessonTitle} · {assessmentLabel[item.state]}
                  {item.score !== null ? ` · ${item.score}%` : ""}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {certificates.length > 0 ? (
        <section className="lp-panel" aria-labelledby="certificate-heading">
          <h2 id="certificate-heading">Completion records</h2>
          <ul>
            {certificates.map((award) => (
              <li key={award.id}>
                <Link href={`/student/awards/${award.id}`}>
                  {award.courseTitle} · {award.certificateNumber}
                </Link>
                {award.revoked ? <span>Revoked</span> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
