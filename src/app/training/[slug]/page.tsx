import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InstitutePage } from "@/components/institute/InstitutePage";
import { AcademyProgrammeView } from "@/components/partner/AcademyProgrammeView";
import { getAcademyProgramme } from "@/lib/academy-programmes";
import { claimLabel, getAcademy } from "@/lib/institute-catalogue";
import { academyImage } from "@/lib/academy-images";
import "@/styles/institute-pages.css";

type AcademyPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: AcademyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const programme = getAcademyProgramme(slug);
  if (programme) {
    return {
      title: programme.title,
      description: programme.summary,
      alternates: { canonical: `/training/${programme.slug}` },
    };
  }
  const academy = getAcademy(slug);
  if (!academy) {
    return { title: "Academy" };
  }
  return {
    title: academy.title,
    description: academy.intro,
    alternates: { canonical: `/training/${academy.slug}` },
  };
}

export default async function AcademyPage({ params }: AcademyPageProps) {
  const { slug } = await params;
  const programme = getAcademyProgramme(slug);
  if (programme) {
    return <AcademyProgrammeView programme={programme} />;
  }
  const academy = getAcademy(slug);
  if (!academy) {
    notFound();
  }

  return (
    <InstitutePage
      tone="story"
      photo={academyImage(academy.slug)}
      eyebrow="Training academy"
      title={academy.title}
      lead={academy.intro}
    >
      <section className="ia-section">
        <div className="container">
          <p className="ia-intro">Who it serves: {academy.serves}</p>
          <ul className="ia-academy-list">
            {academy.programmes.map((programme) => (
              <li key={programme.slug}>
                <div>
                  <h2>
                    <Link href={`/courses/${programme.slug}`}>{programme.title}</Link>
                  </h2>
                  <p>{claimLabel(programme.claim)}</p>
                </div>
                <p>{programme.duration}</p>
              </li>
            ))}
          </ul>
          <p className="ia-note">
            Schedules and fees are published only for a confirmed cohort. Examination preparation
            is not the same as an authorised course or an awarded credential.
          </p>
          <div className="ia-actions">
            <Link className="ia-btn" href="/contact">
              Enquire now
            </Link>
            <Link className="ia-btn dark" href="/training">
              Software and AI programmes
            </Link>
          </div>
        </div>
      </section>
    </InstitutePage>
  );
}
