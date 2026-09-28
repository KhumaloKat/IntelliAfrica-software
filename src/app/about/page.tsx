import { AboutSection } from "@/components/about/AboutSection";
import { site } from "@/lib/data";

export const metadata = {
  title: "About",
  description: `About ${site.name}, a cloud and AI training platform.`,
};

export default function AboutPage() {
  return <AboutSection />;
}
