import Link from "next/link";
import { site } from "@/lib/data";
import { GeoFooter } from "@/components/geo/GeoFooter";
import { GeoServices } from "@/components/geo/GeoServices";

export const metadata = {
  title: "Services",
  description: `${site.name} drone mapping, GIS, utility networks, training and licensing support.`,
};

export default function ServicesPage() {
  return (
    <div className="ge-page">
      <GeoServices />
      <section className="ge-section">
        <div className="container">
          <p className="ge-note">
            Licence resale and authorised Esri training are confirmed per bid. For scheduled
            academy enrolment, see <Link href="/courses">courses</Link>.
          </p>
        </div>
      </section>
      <GeoFooter />
    </div>
  );
}
