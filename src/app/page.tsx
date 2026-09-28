import { Hero } from "@/components/home/Hero";
// import { ServicesCarousel } from "@/components/home/ServicesCarousel";
import { DroneApplications } from "@/components/home/DroneApplications";
import { ApplyNow } from "@/components/home/ApplyNow";
import { CoursesCarousel } from "@/components/home/CoursesCarousel";
import { OurFacts } from "@/components/home/OurFacts";
import { ContactUs } from "@/components/home/ContactUs";
import { Reveal } from "@/components/ui/Reveal";
import { getPublishedCourses } from "@/lib/server/courses";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const courses = await getPublishedCourses();

  return (
    <>
      <Hero />
      {/* Hidden for now: Drone Training, Applications, and IT Solutions cards.
      <ServicesCarousel />
      */}
      <Reveal>
        <OurFacts />
      </Reveal>
      <DroneApplications />
      <Reveal>
        <ApplyNow />
      </Reveal>
      <Reveal>
        <CoursesCarousel courses={courses} />
      </Reveal>
      <Reveal>
        <ContactUs />
      </Reveal>
    </>
  );
}
