import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";

export function ApplyNow() {
  return (
    <section className="apply-now" id="apply">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 align-self-center">
            <div className="row">
              <div className="col-lg-12">
                <div className="item">
                  <h3>Start Your Drone Training Journey</h3>
                  <p>
                    Build professional drone operations skills through practical
                    training in agriculture, mapping, inspection, light shows,
                    real estate, engineering, and computer vision.
                  </p>
                  <div className="main-button-red">
                    <div className="scroll-to-section">
                      <Link href="/courses">Explore Courses</Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-12">
                <div className="item">
                  <h3>Industry Applications &amp; IT Solutions</h3>
                  <p>
                    IntelliAfrica supports drone applications and IT solutions
                    for organisations that need technical capability, operational
                    workflows, and emerging aerial technology.
                  </p>
                  <div className="main-button-yellow">
                    <div className="scroll-to-section">
                      <a href="#applications">Discover Drone Applications</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <Accordion
              items={[
                {
                  id: "training",
                  title: "Professional drone training",
                  content: (
                    <p>
                      Training is structured around practical drone operations
                      and industry applications. Learners work with workflows
                      used in professional aerial work, from field capture to
                      technical systems.
                    </p>
                  ),
                },
                {
                  id: "applications",
                  title: "Practical industry applications",
                  content: (
                    <p>
                      Training covers how drones are used in precision
                      agriculture, mapping and surveying, infrastructure
                      inspection, real-estate review, drone light shows with
                      Skybrush, surveillance, engineering, and computer vision.
                    </p>
                  ),
                },
                {
                  id: "technology",
                  title: "Technology and IT solutions",
                  content: (
                    <p>
                      The platform is not limited to an academy model. It also
                      covers IT solutions that connect drone systems, data, and
                      operational technology.
                    </p>
                  ),
                },
                {
                  id: "skills",
                  title: "Industry-ready skills",
                  last: true,
                  content: (
                    <p>
                      Course pages currently provide public information about
                      each training area. Programme delivery details will be
                      expanded as the platform develops.
                    </p>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
