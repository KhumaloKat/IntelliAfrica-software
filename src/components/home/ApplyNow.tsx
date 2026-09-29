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
                  <h3>Start Your Cloud &amp; AI Training</h3>
                  <p>
                    Build practical skills in cloud platforms, machine learning,
                    data, DevOps, security, and cost. Cohort length and fees are
                    confirmed when a class is scheduled.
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
                  <h3>Learning Paths</h3>
                  <p>
                    Follow a suggested route for roles such as cloud engineer,
                    data engineer, or AI engineer. These are study sequences, not
                    job offers or licences.
                  </p>
                  <div className="main-button-yellow">
                    <div className="scroll-to-section">
                      <Link href="/learning-paths">View Learning Paths</Link>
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
                  id: "platforms",
                  title: "Cloud platforms",
                  content: (
                    <p>
                      Courses cover cloud fundamentals, then AWS, Microsoft Azure,
                      and Google Cloud. Platform names describe the technology.
                      They are not a claim of official partnership.
                    </p>
                  ),
                },
                {
                  id: "ai-data",
                  title: "AI and data",
                  content: (
                    <p>
                      Study artificial intelligence, machine learning, generative
                      systems, data engineering, and analytics. Completing a
                      course does not by itself award a qualification.
                    </p>
                  ),
                },
                {
                  id: "engineering",
                  title: "DevOps and security",
                  content: (
                    <p>
                      Delivery, infrastructure as code, containers, identity, and
                      cloud security operations are taught as professional
                      practice, not as a certified credential.
                    </p>
                  ),
                },
                {
                  id: "enterprise",
                  title: "Enterprise training",
                  last: true,
                  content: (
                    <p>
                      Organisations can enquire about a private cohort. Scope is
                      agreed after the enquiry. Use the contact form to start
                      that conversation.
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
