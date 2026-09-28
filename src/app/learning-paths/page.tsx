import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/lib/data";
import { getPublishedLearningPaths } from "@/lib/server/learning-paths";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Learning paths",
  description: `Study routes on ${site.name} for cloud, data, AI, security, and FinOps roles.`,
};

export default async function LearningPathsPage() {
  const paths = await getPublishedLearningPaths();

  return (
    <>
      <section className="cloud-page-hero">
        <div className="container">
          <p className="cloud-kicker">Learning paths</p>
          <h1>Choose a role, then follow the courses.</h1>
          <p className="cloud-lead">
            Each path is a recommended sequence. It is not a job placement,
            licence, or accredited qualification.
          </p>
        </div>
      </section>
      <section className="cloud-section">
        <div className="container cloud-stack">
          {paths.map((path) => (
            <article className="cloud-card cloud-path-card" id={path.slug} key={path.slug}>
              <p className="cloud-kicker">Career role</p>
              <h2>{path.title}</h2>
              <p>{path.summary}</p>
              <h3>Skills</h3>
              <ul className="cloud-chip-list">
                {path.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <h3>Progression</h3>
              <ol className="cloud-mini-path">
                {path.progression.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <h3>Recommended courses</h3>
              <ol className="cloud-course-sequence">
                {path.courses
                  .filter((item) => item.course.published)
                  .map((item) => (
                    <li key={item.course.slug}>
                      <Link href={`/courses/${item.course.slug}`}>{item.course.title}</Link>
                      <span>
                        {item.course.platform}
                        {item.course.level ? ` · ${item.course.level}` : ""}
                      </span>
                    </li>
                  ))}
              </ol>
            </article>
          ))}
        </div>
        <Footer />
      </section>
    </>
  );
}
