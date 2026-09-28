import { UiCard } from "@/components/ui/UiCard";
import type { ApplicationArea } from "@/lib/data";

type ApplicationCardProps = {
  application: ApplicationArea;
};

export function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <UiCard
      title={application.title}
      description={application.shortDescription}
      image={application.image}
      imageAlt=""
      badge={application.category}
      href="/courses"
      ctaLabel="Explore Training"
    />
  );
}
