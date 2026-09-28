import { Footer } from "@/components/layout/Footer";
import { TeamOrganogram } from "@/components/team/TeamOrganogram";
import { site } from "@/lib/data";
import { buildTeamOrganogram, listTeamMembers } from "@/lib/server/team";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Team",
  description: `The ${site.name} team organogram.`,
};

export default async function TeamPage() {
  const members = await listTeamMembers();
  const tree = buildTeamOrganogram(members);

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>People</h6>
              <h2>Our team</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="meetings-page" id="team">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="meeting-single-item">
                <div className="down-content about-content team-page-content">
                  <h4 className="team-section-title">Team</h4>
                  <p className="team-section-intro">
                    Meet the people behind {site.name}. The director sits at the top, with each
                    department and its team shown underneath.
                  </p>
                  <TeamOrganogram tree={tree} />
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
