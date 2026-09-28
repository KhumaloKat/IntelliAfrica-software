import { Footer } from "@/components/layout/Footer";

type AccountSummaryProps = {
  title: string;
  kicker: string;
  name: string;
  email: string;
  role: string;
  note: string;
};

export function AccountSummary({
  title,
  kicker,
  name,
  email,
  role,
  note,
}: AccountSummaryProps) {
  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>{kicker}</h6>
              <h2>{title}</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="meetings-page">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="account-panel">
                <h3>Account</h3>
                <p>
                  <strong>Name:</strong> {name}
                </p>
                <p>
                  <strong>Email:</strong> {email}
                </p>
                <p>
                  <strong>Role:</strong> {role}
                </p>
                <p className="account-panel-note">{note}</p>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
