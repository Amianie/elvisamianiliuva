import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { ExperienceSection } from "@/components/sections/experience";
import { ProjectsSection } from "@/components/sections/projects";
import { SkillsSection } from "@/components/sections/skills";
import { LeadershipSection } from "@/components/sections/leadership";
import { ContactSection } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ProjectsSection />
      <ExperienceSection />
      <LeadershipSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
