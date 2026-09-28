import { AboutSection } from "@/components/about/AboutSection";
import { site } from "@/lib/data";

export const metadata = {
  title: "About",
  description: `About ${site.name}, a drone technology and training platform.`,
};

export default function AboutPage() {
  return <AboutSection />;
}
