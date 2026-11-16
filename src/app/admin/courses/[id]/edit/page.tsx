import { notFound } from "next/navigation";
import { CourseForm } from "@/components/admin/CourseForm";
import { updateCourse } from "@/lib/admin/course-actions";
import { formatAdminDateTime } from "@/lib/admin/format";
import { getAdminCourse, getAdminCourseCategories } from "@/lib/server/admin";
import { site } from "@/lib/data";

export const metadata = {
  title: "Edit course",
  description: `${site.name} edit course.`,
};

export default async function EditAdminCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [course, categories] = await Promise.all([
    getAdminCourse(id),
    getAdminCourseCategories(),
  ]);
  if (!course) {
    notFound();
  }

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Edit course</h1>
          <p>
            ID {course.id} · Created {formatAdminDateTime(course.createdAt)} ·
            Updated {formatAdminDateTime(course.updatedAt)}
          </p>
        </div>
      </div>
      <div className="admin-card">
        <CourseForm
          action={updateCourse}
          courseId={course.id}
          categories={categories}
          submitLabel="Save course"
          defaults={{
            title: course.title,
            slug: course.slug,
            shortDescription: course.shortDescription,
            description: course.description,
            overview: course.overview,
            categoryId: course.categoryId,
            image: course.image,
            previewVideoUrl: course.previewVideoUrl ?? "",
            level: course.level,
            platform: course.platform,
            durationLabel: course.durationLabel,
            deliveryLabel: course.deliveryLabel,
            credentialOwner: course.credentialOwner,
            claimType: course.claimType,
            learningOutcomes: course.learningOutcomes,
            industryApplications: course.industryApplications,
            requirements: course.requirements,
            targetAudience: course.targetAudience,
            published: course.published,
          }}
        />
      </div>
    </>
  );
}
