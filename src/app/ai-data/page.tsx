import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { site, topicGroups } from "@/lib/data";
import { getPublishedCourses } from "@/lib/server/courses";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "AI and data",
  description: `Artificial intelligence, machine learning, and data courses on ${site.name}.`,
};

export default async function AiDataPage() {
  const courses = await getPublishedCourses();
  const listed = courses.filter((course) =>
    ["AI & Machine Learning", "Data & Analytics"].includes(course.category),
  );

  return (
    <>
      <section className="cloud-page-hero">
        <div className="container">
          <p className="cloud-kicker">AI &amp; data</p>
          <h1>Learn the systems that turn data into decisions.</h1>
          <p className="cloud-lead">
            Foundations first, then machine learning, generative systems, data
            engineering, and analytics. No accredited AI qualification is claimed.
          </p>
        </div>
      </section>
      <section className="cloud-section">
        <div className="container">
          <div className="cloud-grid cloud-grid-3">
            {topicGroups.aiData.map((item) => (
              <article className="cloud-card" key={item.title}>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <Link className="cloud-text-link" href={item.href}>
                  View course
                </Link>
              </article>
            ))}
          </div>
          <h2 className="cloud-subhead">Courses in this area</h2>
          <ul className="cloud-course-sequence">
            {listed.map((course) => (
              <li key={course.slug}>
                <Link href={`/courses/${course.slug}`}>{course.title}</Link>
                <span>
                  {course.category}
                  {course.level ? ` · ${course.level}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <Footer />
      </section>
    </>
  );
}
