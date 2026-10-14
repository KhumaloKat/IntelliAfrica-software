import Image from "next/image";
import Link from "next/link";
import { careers, projects } from "@/lib/geoelevate";

export function GeoProjects({ showCareers = true }: { showCareers?: boolean }) {
  return (
    <section className="ge-section ge-projects-block" id="projects">
      <div className="container">
        <header className="ge-block-head">
          <p>Projects</p>
          <h2>Delivery that matches African infrastructure work</h2>
        </header>
        <div className="ge-grid-3">
          {projects.map((project) => (
            <article key={project.title} className="ge-card ge-project">
              <Image src={project.image} alt="" width={720} height={400} />
              <div>
                <small>{project.place}</small>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
              </div>
            </article>
          ))}
        </div>
        {showCareers ? (
          <>
            <header className="ge-block-head" id="careers">
              <p>Careers</p>
              <h2>People who can deliver spatial work</h2>
            </header>
            <div className="ge-grid-3">
              {careers.map((role) => (
                <article key={role.title} className="ge-card">
                  <h3>{role.title}</h3>
                  <p>{role.text}</p>
                </article>
              ))}
            </div>
          </>
        ) : null}
        <p className="ge-projects-cta">
          <Link className="ge-btn" href="/contact">
            {showCareers ? "Send a CV or project enquiry" : "Discuss a project"}
          </Link>
        </p>
      </div>
    </section>
  );
}
