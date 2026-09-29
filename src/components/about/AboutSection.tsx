import { Footer } from "@/components/layout/Footer";
import { aboutContent } from "@/lib/data";

export function AboutSection() {
  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>{aboutContent.eyebrow}</h6>
              <h2>{aboutContent.title}</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="meetings-page" id="about">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="meeting-single-item">
                <div className="down-content about-content">
                  <h4>{aboutContent.title}</h4>
                  <p>{aboutContent.intro}</p>
                  {aboutContent.sections.map((section) => (
                    <p key={section.title}>
                      <strong>{section.title}. </strong>
                      {section.body}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
