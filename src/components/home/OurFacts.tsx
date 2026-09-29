import { focusAreas } from "@/lib/data";

export function OurFacts() {
  return (
    <section className="our-facts">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <h2>What Intelliafrica Focuses On</h2>
          </div>
          {focusAreas.map((area) => (
            <div className="col-lg-3 col-md-6" key={area.id}>
              <div className="count-area-content">
                <div className="count-digit focus-icon">
                  <i className={`fa ${area.icon}`} aria-hidden="true"></i>
                </div>
                <div className="count-title">{area.title}</div>
                <p className="focus-summary">{area.summary}</p>
                <p className="focus-detail">{area.detail}</p>
                <ul className="focus-points">
                  {area.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
