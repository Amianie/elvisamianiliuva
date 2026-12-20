import { Trophy } from "lucide-react";
import { awards, education, leadership } from "@/data/profile";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function LeadershipSection() {
  const EduIcon = education.icon;
  return (
    <section id="leadership" tabIndex={-1} className="bg-zinc-50 py-24 focus:outline-none dark:bg-white/[0.015]">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Community & recognition"
          title="Leadership, awards & education"
          description="I believe in building communities as well as software. These are the programmes and groups that have shaped me."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={`${item.title}-${item.org}`} delay={(i % 3) * 80} className="card group p-6">
                <div className="mb-5 grid size-11 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 transition group-hover:scale-110 dark:text-emerald-400">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400/90">{item.org}</p>
                {item.period && <p className="mt-1 font-mono text-xs">{item.period}</p>}
                <p className="mt-3 leading-relaxed">{item.description}</p>
              </Reveal>
            );
          })}

          {/* Education */}
          <Reveal delay={160} className="card relative overflow-hidden p-6">
            <div className="absolute -right-8 -top-8 size-32 rounded-full bg-sky-500/10 blur-2xl" />
            <div className="mb-5 grid size-11 place-items-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
              <EduIcon className="size-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-white">
              {education.degree}
            </h3>
            <p className="text-sm font-medium text-sky-700 dark:text-sky-400/90">{education.school}</p>
            {education.period && <p className="mt-1 font-mono text-xs">{education.period}</p>}
            <p className="mt-3 leading-relaxed">Proud graduate. This is where my journey in tech and community leadership began.</p>
          </Reveal>
        </div>

        {/* Awards strip */}
        <Reveal className="mt-8">
          <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="grid size-11 place-items-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Trophy className="size-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-white">Awards</h3>
            </div>
            <div className="flex flex-wrap gap-3 sm:ml-6">
              {awards.map((a) => (
                <span key={a.title} className="chip !border-amber-500/30 !bg-amber-500/10 !px-4 !py-1.5 !text-sm">
                  <span aria-hidden="true">🏆&nbsp;</span>
                  {a.year && <span className="mr-2 font-mono text-xs text-amber-700 dark:text-amber-400">{a.year}</span>}
                  {a.title}
                  <span className="ml-2 text-zinc-500">· {a.org}</span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
