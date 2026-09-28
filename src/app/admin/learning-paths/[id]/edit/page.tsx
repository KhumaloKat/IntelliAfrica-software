import { notFound } from "next/navigation";
import { LearningPathForm } from "@/components/admin/LearningPathForm";
import { site } from "@/lib/data";
import { getAdminLearningPath } from "@/lib/server/learning-paths";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Edit learning path",
  description: `${site.name} edit learning path.`,
};

export default async function EditLearningPathPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const path = await getAdminLearningPath(id);
  if (!path) {
    notFound();
  }

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Edit {path.title}</h1>
          <p>Use published course slugs. Unknown slugs are rejected.</p>
        </div>
      </div>
      <div className="admin-card">
        <LearningPathForm
          path={{
            id: path.id,
            title: path.title,
            summary: path.summary,
            skills: path.skills,
            progression: path.progression,
            courseSlugs: path.courses.map((item) => item.course.slug),
          }}
        />
      </div>
    </>
  );
}
