import type { Course } from "@/lib/data";
import { CourseCard } from "@/components/courses/CourseCard";
import { TemplateCarousel } from "@/components/ui/TemplateCarousel";
import { SectionHeading } from "@/components/ui/SectionHeading";

type CoursesCarouselProps = {
  courses: Course[];
};

export function CoursesCarousel({ courses }: CoursesCarouselProps) {
  return (
    <section className="our-courses" id="courses">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <SectionHeading title="Our Popular Courses" />
          </div>
          <div className="col-lg-12">
            <TemplateCarousel
              className="owl-courses-item"
              breakpoints={{ 0: 1, 600: 2, 992: 4 }}
            >
              {courses.map((course) => (
                <CourseCard key={course.slug} course={course} />
              ))}
            </TemplateCarousel>
          </div>
        </div>
      </div>
    </section>
  );
}
