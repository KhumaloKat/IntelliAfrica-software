import Link from "next/link";
import { programmeImage, type AcademyProgramme } from "@/lib/academy-programmes";

function credentialLine(programme: AcademyProgramme) {
  if (programme.credentialTags.includes("vendor")) {
    return "IntelliAfrica certificate · vendor-exam preparation";
  }
  return "IntelliAfrica certificate · not a QCTO award";
}

export function ProgrammeCard({ programme }: { programme: AcademyProgramme }) {
  const outcome = programme.outcomes[0];
  return (
    <article className="ln-card">
      <div className={`ln-card-cover ln-cover-${programme.domain.replace(/\s+/g, "-").toLowerCase()}`}>
        <img src={programmeImage(programme.slug)} alt="" />
      </div>
      <div className="ln-card-body">
        <p className="ln-card-tags">
          <span>{programme.domain}</span>
          <span>{programme.level}</span>
        </p>
        <p className="ln-card-caption">{programme.effort}</p>
        <h3>
          <Link href={`/training/${programme.slug}`}>{programme.title}</Link>
        </h3>
        <p className="ln-stat">{programme.duration}</p>
        <p className="ln-stat-note">{programme.format}</p>
        <hr />
        <p>{programme.summary}</p>
        {outcome ? <p className="ln-pull">{outcome}</p> : null}
        <p className="ln-by">{credentialLine(programme)}</p>
        <p className="ln-card-start">{programme.prerequisite}</p>
        <Link className="px-btn" href={`/training/${programme.slug}`}>
          Open {programme.title}
        </Link>
      </div>
    </article>
  );
}
