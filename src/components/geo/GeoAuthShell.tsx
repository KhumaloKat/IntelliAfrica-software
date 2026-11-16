import { InstituteFooter } from "@/components/institute/InstituteFooter";

export function GeoAuthShell({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="ia-public">
      <section className="ia-page-hero">
        <div className="container">
          <p className="ia-kicker">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="ia-lead">{lead}</p>
        </div>
      </section>
      <section className="ia-section">
        <div className="container ia-auth-panel">{children}</div>
      </section>
      <InstituteFooter />
    </div>
  );
}
