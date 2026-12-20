import { projects } from "@/data/projects";
import { ProjectCard } from "../project-card";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function ProjectsSection() {
  return (
    <section id="projects" tabIndex={-1} className="bg-zinc-50 py-24 focus:outline-none dark:bg-white/[0.015]">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Selected work"
          title="Case studies"
          description="Products I've designed and built: what the problem was, how I approached it and what came out of it."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 120}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
