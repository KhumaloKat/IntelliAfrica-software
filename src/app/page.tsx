import { Landing } from "@/components/home/Landing";
import { ContactUs } from "@/components/home/ContactUs";
import { getPublishedCourses } from "@/lib/server/courses";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const courses = await getPublishedCourses();

  return (
    <>
      <Landing courses={courses} />
      <ContactUs />
    </>
  );
}
