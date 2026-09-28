import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { platforms, site } from "@/lib/data";
import { getPublishedCourses } from "@/lib/server/courses";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Cloud platforms",
  description: `AWS, Microsoft Azure, and Google Cloud training on ${site.name}.`,
};

export default async function PlatformsPage() {
  const courses = await getPublishedCourses();

  return (
    <>
      <section className="cloud-page-hero">
        <div className="container">
          <p className="cloud-kicker">Cloud platforms</p>
          <h1>Train on AWS, Azure, and Google Cloud.</h1>
          <p className="cloud-lead">
            These pages describe courses about the platforms. They do not state
            that Intelliafrica is an official training partner.
          </p>
        </div>
      </section>
      <section className="cloud-section">
        <div className="container cloud-stack">
          {platforms.map((platform) => {
            const matching = courses.filter((course) => course.platform === platform.name);
            return (
              <article className="cloud-card" key={platform.id} id={platform.id}>
                <p className="cloud-badge">{platform.name}</p>
                <h2>{platform.title}</h2>
                <p>{platform.summary}</p>
                <ul className="cloud-chip-list">
                  {platform.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
                <ul className="cloud-course-sequence">
                  {matching.map((course) => (
                    <li key={course.slug}>
                      <Link href={`/courses/${course.slug}`}>{course.title}</Link>
                      <span>{course.level}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <Footer />
      </section>
    </>
  );
}
