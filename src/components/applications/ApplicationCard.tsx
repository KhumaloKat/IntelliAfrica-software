import { UiCard } from "@/components/ui/UiCard";

type ApplicationCardProps = {
  application: {
    title: string;
    shortDescription: string;
    image: string;
    category: string;
  };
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
      ctaLabel="Explore courses"
    />
  );
}
