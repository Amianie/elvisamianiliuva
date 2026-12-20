import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCover({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${project.gradient} ${
        large ? "aspect-[21/9] rounded-3xl" : "aspect-[16/9]"
      }`}
    >
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" />
      <div className="absolute -right-10 -bottom-10 size-48 rounded-full bg-white/20 blur-2xl" />
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <span
          className={`font-display font-bold tracking-tight text-white/95 drop-shadow-sm ${
            large ? "text-4xl sm:text-6xl" : "text-3xl"
          }`}
        >
          {project.title}
        </span>
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-black/25 px-3 py-1 text-xs font-medium text-white backdrop-blur">
        {project.category}
      </span>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/5"
    >
      <div className="overflow-hidden">
        <div className="transition duration-500 group-hover:scale-[1.03]">
          <ProjectCover project={project} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-white">
            {project.title}
          </h3>
          <ArrowUpRight className="size-5 shrink-0 text-zinc-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-500" />
        </div>
        <p className="mt-2 flex-1 leading-relaxed">{project.tagline}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
        <span className="mt-5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          Read case study →
        </span>
      </div>
    </Link>
  );
}
