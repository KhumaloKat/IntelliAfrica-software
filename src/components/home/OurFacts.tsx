import { factsVideo, focusAreas } from "@/lib/data";
import { FactsVideo } from "@/components/home/FactsVideo";

export function OurFacts() {
  return (
    <section className="our-facts">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="row">
              <div className="col-lg-12">
                <h2>What IntelliAfrica Focuses On</h2>
              </div>
              {focusAreas.map((area, index) => (
                <div className="col-lg-6" key={area.id}>
                  <div
                    className={`count-area-content${index === 2 ? " new-students" : ""}`}
                  >
                    <div className="count-digit focus-icon">
                      <i className={`fa ${area.icon}`} aria-hidden="true"></i>
                    </div>
                    <div className="count-title">{area.title}</div>
                    <p className="focus-summary">{area.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6 align-self-center">
            <FactsVideo src={factsVideo} />
          </div>
        </div>
      </div>
    </section>
  );
}
