import { contactInfo, site } from "@/lib/data";

export function SubHeader() {
  return (
    <div className="sub-header">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 col-sm-8">
            <div className="left-content">
              <p>
                <em>{site.name}</em> — {site.tagline}
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-sm-4">
            <div className="right-icons">
              <ul>
                <li>
                  <a
                    href={contactInfo.socials.facebook}
                    aria-label="Facebook"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="fa fa-facebook"></i>
                  </a>
                </li>
                <li>
                  <a
                    href={contactInfo.socials.instagram}
                    aria-label="Instagram"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="fa fa-instagram"></i>
                  </a>
                </li>
                <li>
                  <a
                    href={contactInfo.socials.linkedin}
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="fa fa-linkedin"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
