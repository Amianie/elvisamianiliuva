import { skills } from "@/data/profile";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function SkillsSection() {
  return (
    <section id="skills" tabIndex={-1} className="py-24 focus:outline-none">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Toolbox"
          title="Skills & technologies"
          description="The languages, frameworks and tools I use to take ideas to production, plus the skills I use in the classroom."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} delay={(i % 3) * 80} className="card p-6">
                <div className="mb-5 grid size-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-500/15 to-sky-500/15 text-emerald-600 dark:text-emerald-400">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-white">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
