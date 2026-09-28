import { trainingAreas } from "@/lib/data";
import { TemplateCarousel } from "@/components/ui/TemplateCarousel";
import { UiCard } from "@/components/ui/UiCard";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesCarousel() {
  return (
    <section className="services">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <TemplateCarousel
              className="owl-service-item"
              breakpoints={{ 0: 1, 700: 2, 1000: 3 }}
            >
              {trainingAreas.map((area, index) => (
                <div className="item" key={area.id}>
                  <Reveal delay={index * 80}>
                    <UiCard
                      title={area.title}
                      description={area.description}
                      icon={area.icon}
                      href={area.href}
                      ctaLabel={area.ctaLabel}
                    />
                  </Reveal>
                </div>
              ))}
            </TemplateCarousel>
          </div>
        </div>
      </div>
    </section>
  );
}
