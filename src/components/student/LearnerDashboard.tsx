import Link from "next/link";
import type { LearnerWorkspace } from "@/lib/server/learner-portal";

const assessmentLabel = {
  "not-started": "Not started",
  "in-progress": "In progress",
  passed: "Passed",
  "not-passed": "Not passed",
} as const;

const projectPanel = {
  id: "projects",
  title: "Projects",
  text: "Projects are not part of this record yet.",
};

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
  const { programme, modules, assessments, certificates, capstone, feedback, calendar, week } = workspace;

  return (
    <div className="lp-dash">
      {demo ? (
        <p className="lp-banner" role="status">
          Sample layout. These programmes, scores and progress figures are not your enrolment.
        </p>
      ) : null}
      {justEnrolled && !demo ? (
        <p className="lp-banner" role="status">
          You are enrolled. This page shows the record stored for your account.
        </p>
      ) : null}
      <p className="lp-hello">Hello, {name || "learner"}</p>

      <section id="programme" className="lp-panel" aria-labelledby="programme-heading">
        <h2 id="programme-heading">Current programme</h2>
        {programme ? (
          <>
            <h3>{programme.title}</h3>
            <p>
              {programme.status}
              {demo ? "" : " · from your enrolment"}
            </p>
            <p className="lp-progress-label">
              {programme.completedLessons} of {programme.totalLessons} lessons complete · {programme.progressPercent}%
            </p>
            <div className="lp-bar" aria-hidden="true">
              <span style={{ width: `${programme.progressPercent}%` }} />
            </div>
            {demo ? null : (
              <Link className="lp-link" href={`/student/courses/${programme.slug}`}>
                Open programme
              </Link>
            )}
          </>
        ) : (
          <>
            <p>You are not enrolled in a programme yet.</p>
            <Link className="lp-link" href="/training">
              View programmes
            </Link>
          </>
        )}
      </section>

      <section id="modules" className="lp-panel" aria-labelledby="modules-heading">
        <h2 id="modules-heading">Modules</h2>
        {modules.length === 0 ? (
          <p>Modules appear here after you are enrolled and the programme has published lessons.</p>
        ) : (
          modules.map((module) => (
            <div key={module.id} className="lp-module">
              <h3>{module.title}</h3>
              {module.lessons.length === 0 ? (
                <p>No published lessons in this module.</p>
              ) : (
                <ul>
                  {module.lessons.map((lesson) => (
                    <li key={lesson.id}>
                      <Link href={lesson.href}>{lesson.title}</Link>
                      <span>{lesson.completed ? "Complete" : "Not complete"}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))
        )}
      </section>

      <section id="assessments" className="lp-panel" aria-labelledby="assessments-heading">
        <h2 id="assessments-heading">Assessments</h2>
        {assessments.length === 0 ? (
          <p>Quizzes appear here when a lesson in your programme has one. None are recorded yet.</p>
        ) : (
          <ul className="lp-assessments">
            {assessments.map((item) => (
              <li key={item.id}>
                <Link href={item.href}>{item.title}</Link>
                <span>
                  {item.lessonTitle} · {assessmentLabel[item.state]}
                  {item.score !== null ? ` · ${item.score}%` : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="certificate" className="lp-panel" aria-labelledby="certificate-heading">
        <h2 id="certificate-heading">Certificate</h2>
        {certificates.length === 0 ? (
          <p>An IntelliAfrica completion record appears here after it is issued. It is not a QCTO or vendor certificate.</p>
        ) : (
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
        )}
      </section>

      <section id="capstone" className="lp-panel" aria-labelledby="capstone-heading">
        <h2 id="capstone-heading">Capstone</h2>
        {capstone ? (
          <>
            <p className="lp-progress-label">{capstone.status}</p>
            <p className="lp-plan">{capstone.repoNote || "No private repository note has been recorded."}</p>
          </>
        ) : (
          <p>Capstone review is not available yet. No project status is recorded here.</p>
        )}
      </section>

      <section id="calendar" className="lp-panel" aria-labelledby="calendar-heading">
        <h2 id="calendar-heading">Calendar</h2>
        <p>Live sessions for your programme. This calendar is separate from the public course schedule.</p>
        {calendar.length === 0 ? (
          <p>Nothing is scheduled in your record.</p>
        ) : (
          <ul>
            {calendar.map((item) => (
              <li key={item.id}>
                <span className="lp-progress-label">{item.title}</span>
                <span>
                  {item.when}
                  {item.place ? ` · ${item.place}` : ""} · {item.attendance}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="week" className="lp-panel" aria-labelledby="week-heading">
        <h2 id="week-heading">Weekly plan</h2>
        {week ? (
          <>
            <p className="lp-progress-label">{week.label}</p>
            <p className="lp-plan">{week.body}</p>
          </>
        ) : (
          <p>A weekly plan is not available yet.</p>
        )}
      </section>

      <section id="mentor" className="lp-panel" aria-labelledby="mentor-heading">
        <h2 id="mentor-heading">Mentor feedback</h2>
        {feedback.length === 0 ? (
          <p>Mentor feedback is not recorded yet.</p>
        ) : (
          <ul>
            {feedback.map((item) => (
              <li key={item.id}>
                <span className="lp-plan">{item.body}</span>
                <span>
                  {item.authorName} · {item.when}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id={projectPanel.id} className="lp-panel lp-empty" aria-labelledby={`${projectPanel.id}-heading`}>
        <h2 id={`${projectPanel.id}-heading`}>{projectPanel.title}</h2>
        <p>{projectPanel.text}</p>
      </section>
    </div>
  );
}
