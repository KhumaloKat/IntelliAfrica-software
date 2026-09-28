import Link from "next/link";
import { applications } from "@/lib/data";
import { ApplicationCard } from "@/components/applications/ApplicationCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function DroneApplications() {
  return (
    <section className="upcoming-meetings" id="applications">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <Reveal>
              <SectionHeading title="Explore Our Drone Applications" />
            </Reveal>
          </div>
          <div className="col-lg-4">
            <Reveal>
              <div className="categories">
                <h4>Application Areas</h4>
                <ul>
                  {applications.map((application) => (
                    <li key={application.slug}>
                      <a href={`#${application.slug}`}>{application.title}</a>
                    </li>
                  ))}
                </ul>
                <div className="main-button-red">
                  <Link href="/courses">View Training Courses</Link>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="col-lg-8">
            <div className="row">
              {applications.map((application, index) => (
                <div className="col-lg-6" key={application.slug} id={application.slug}>
                  <Reveal delay={index * 70}>
                    <ApplicationCard application={application} />
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
