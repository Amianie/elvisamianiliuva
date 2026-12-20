import { Briefcase, GraduationCap } from "lucide-react";
import { experience } from "@/data/profile";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function ExperienceSection() {
  return (
    <section id="experience" tabIndex={-1} className="py-24 focus:outline-none">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="My career covers both software engineering and education, and each one makes me better at the other."
        />

        <ol className="relative ml-3 border-l border-zinc-200 dark:border-white/10">
          {experience.map((job, i) => {
            const Icon = job.kind === "Teaching" ? GraduationCap : Briefcase;
            const accent =
              job.kind === "Teaching"
                ? "bg-sky-500/10 text-sky-600 ring-sky-500/30 dark:text-sky-400"
                : "bg-emerald-500/10 text-emerald-600 ring-emerald-500/30 dark:text-emerald-400";
            return (
              <Reveal as="li" key={job.org} delay={i * 80} className="relative pb-12 pl-10 last:pb-0">
                <span
                  className={`absolute -left-[17px] top-0 grid size-8 place-items-center rounded-full bg-white ring-1 dark:bg-zinc-950 ${accent}`}
                >
                  <Icon className="size-4" />
                </span>
                <div className="card p-6 transition hover:border-zinc-300 dark:hover:border-white/20">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-white">
                      {job.org}
                    </h3>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${accent}`}>
                      {job.kind}
                    </span>
                    {job.period && (
                      <span className="ml-auto font-mono text-xs text-zinc-500">{job.period}</span>
                    )}
                  </div>
                  <p className="mt-1 font-medium text-zinc-800 dark:text-zinc-200">{job.role}</p>
                  <ul className="mt-4 space-y-2">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
