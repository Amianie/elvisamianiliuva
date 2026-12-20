import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Lightbulb, Target } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { ProjectCover } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { GitHubIcon } from "@/components/icons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title}: Case Study`,
    description: project.summary,
    openGraph: { title: `${project.title}: Case Study`, description: project.summary },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-900 dark:hover:text-white"
        >
          <ArrowLeft className="size-4" /> All projects
        </Link>

        {/* Header */}
        <header className="mt-8">
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
            Case study · {project.category}
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl dark:text-white">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-xl leading-relaxed">{project.tagline}</p>

          {(project.links?.live || project.links?.repo) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.live && (
                <a href={project.links.live} target="_blank" rel="noreferrer" className="btn-primary">
                  Visit live site <ArrowUpRight className="size-4" />
                </a>
              )}
              {project.links.repo && (
                <a href={project.links.repo} target="_blank" rel="noreferrer" className="btn-ghost">
                  <GitHubIcon className="size-4" /> Source code
                </a>
              )}
            </div>
          )}
        </header>

        <Reveal className="mt-12">
          <ProjectCover project={project} large />
        </Reveal>

        {/* Meta */}
        <Reveal className="mt-10 grid gap-6 rounded-2xl border border-zinc-200 p-6 sm:grid-cols-3 dark:border-white/10">
          <Meta label="My role">{project.role}</Meta>
          <Meta label="Type">
            {project.category}
            {project.year ? ` · ${project.year}` : ""}
          </Meta>
          <Meta label="Tech stack">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </Meta>
        </Reveal>

        {/* Body */}
        <div className="mx-auto mt-20 max-w-3xl space-y-20">
          <Block eyebrow="Overview" title="The project">
            <p>{project.summary}</p>
          </Block>

          <div className="grid gap-6 sm:grid-cols-2">
            <Reveal className="card p-7">
              <Target className="mb-4 size-6 text-rose-500" />
              <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-white">The problem</h3>
              <p className="mt-3 leading-relaxed">{project.problem}</p>
            </Reveal>
            <Reveal delay={120} className="card p-7">
              <Lightbulb className="mb-4 size-6 text-emerald-500" />
              <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-white">The solution</h3>
              <p className="mt-3 leading-relaxed">{project.solution}</p>
            </Reveal>
          </div>

          <Block eyebrow="What I built" title="Key features">
            <div className="not-prose mt-2 grid gap-4 sm:grid-cols-2">
              {project.features.map((f, i) => (
                <Reveal key={f.title} delay={(i % 2) * 80} className="card p-5">
                  <h4 className="font-semibold text-zinc-900 dark:text-white">{f.title}</h4>
                  <p className="mt-1.5 text-base leading-relaxed">{f.description}</p>
                </Reveal>
              ))}
            </div>
          </Block>

          <Block eyebrow="How I worked" title="Process">
            <ol className="mt-2 space-y-4">
              {project.process.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 60} className="flex gap-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-sky-500 font-mono text-sm font-bold text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-1.5">
                    <h4 className="font-semibold text-zinc-900 dark:text-white">{step.title}</h4>
                    <p className="mt-1 text-base leading-relaxed">{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </Block>

          <Block eyebrow="Lessons" title="Challenges & learnings">
            <ul className="mt-2 space-y-3">
              {project.challenges.map((c) => (
                <li key={c} className="flex gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-amber-500" />
                  {c}
                </li>
              ))}
            </ul>
          </Block>

          <Block eyebrow="Impact" title="Outcomes">
            <ul className="mt-2 space-y-3">
              {project.outcomes.map((o) => (
                <li key={o} className="flex gap-3">
                  <CheckCircle2 className="mt-1 size-5 shrink-0 text-emerald-500" />
                  {o}
                </li>
              ))}
            </ul>
          </Block>
        </div>

        {/* Next project */}
        <Reveal className="mt-24">
          <Link
            href={`/projects/${next.slug}`}
            className="card group flex items-center justify-between gap-6 p-8 transition hover:border-emerald-500/40"
          >
            <div>
              <p className="text-sm font-medium text-zinc-500">Next case study</p>
              <p className="mt-1 font-display text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-white">
                {next.title}
              </p>
              <p className="mt-1">{next.tagline}</p>
            </div>
            <ArrowRight className="size-8 shrink-0 text-zinc-400 transition group-hover:translate-x-1 group-hover:text-emerald-500" />
          </Link>
        </Reveal>
      </div>
    </article>
  );
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 font-mono text-xs uppercase tracking-wider text-zinc-500">{label}</p>
      <div className="font-medium text-zinc-900 dark:text-zinc-100">{children}</div>
    </div>
  );
}

function Block({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="section">
      <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
        {eyebrow}
      </p>
      <h2 className="mb-5 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
        {title}
      </h2>
      <div className="text-lg leading-relaxed">{children}</div>
    </Reveal>
  );
}
