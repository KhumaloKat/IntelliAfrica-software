import Link from "next/link";
import { site } from "@/lib/data";
import { esriCertPath, trainingTracks } from "@/lib/geoelevate";
import { GeoFooter } from "@/components/geo/GeoFooter";
import { GeoPageHero } from "@/components/geo/GeoPageHero";

export const metadata = {
  title: "Training",
  description: `${site.name} Esri ArcGIS certification preparation and GIS professional training.`,
};

export default function TrainingPage() {
  return (
    <div className="ge-page">
      <GeoPageHero
        eyebrow="Esri training & certification"
        title="Skills for a spatially enabled South Africa"
        lead="We prepare people for Esri Technical Certification exams and deliver workplace ArcGIS Pro training. Esri’s proctored exam is separate. QCTO accreditation is used only where a tender requires it."
        image="/images/geo/ge-training.jpg"
      />
      <section className="ge-section">
        <div className="container ge-grid-3">
          {trainingTracks.map((track) => (
            <article key={track.title} className="ge-card">
              <h3>{track.title}</h3>
              <p>{track.text}</p>
            </article>
          ))}
        </div>
        <div className="container" style={{ marginTop: 40 }}>
          <h2>Recommended Esri certification path</h2>
          <p className="ge-muted">
            Exam prices and names follow Esri’s published programme. We do not sell the Esri exam
            itself.
          </p>
          <div style={{ overflowX: "auto", marginTop: 16 }}>
            <table className="ge-table">
              <thead>
                <tr>
                  <th>Certification</th>
                  <th>Level</th>
                  <th>Typical experience</th>
                </tr>
              </thead>
              <tbody>
                {esriCertPath.map((row) => (
                  <tr key={row.name}>
                    <td>{row.name}</td>
                    <td>{row.level}</td>
                    <td>{row.experience}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 24 }}>
            <Link className="ge-btn" href="/courses">
              Open the academy catalogue
            </Link>
          </p>
        </div>
      </section>
      <GeoFooter />
    </div>
  );
}
