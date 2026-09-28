import type { CourseMaterialItem } from "@/lib/server/lessons";

function actionLabel(type: CourseMaterialItem["type"]) {
  if (type === "PDF" || type === "ARCHIVE") {
    return "Download";
  }
  return "Open";
}

export function LessonMaterials({
  materials,
  heading = "Materials",
}: {
  materials: CourseMaterialItem[];
  heading?: string;
}) {
  if (materials.length === 0) {
    return null;
  }

  return (
    <section className="lms-materials">
      <h3>{heading}</h3>
      <ul>
        {materials.map((material) => {
          const label = actionLabel(material.type);
          const isDownload = label === "Download";
          return (
            <li key={material.id}>
              <span>{material.title}</span>
              <a
                href={material.url}
                {...(isDownload
                  ? { download: true }
                  : { target: "_blank", rel: "noreferrer" })}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
