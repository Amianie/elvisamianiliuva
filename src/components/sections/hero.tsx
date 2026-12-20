import Link from "next/link";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { Socials } from "../socials";

const badges = [
  "Full-Stack Developer",
  "Head of Computer Studies",
  "Kamilimu Cohort 7 · 2 Awards",
  "Innovation Academy Champion · 2024",
  "Future Africa Scholar",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background */}
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-emerald-500/25 via-teal-400/15 to-sky-500/20 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Open to collaborations & opportunities
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-zinc-900 sm:text-6xl dark:text-white">
            Hello, I am {site.name}.
            <br />
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 bg-clip-text text-transparent">
              I build software & teach others to build it.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            I am a full-stack software engineer who builds mobile and web applications with
            Flutter, React, Python and Java. I also teach Computer Studies and Mathematics, and I
            lead the Computer Studies department at Moi Forces Academy, Mombasa.
          </p>

          <p className="mt-4 flex items-center gap-1.5 text-sm">
            <MapPin className="size-4 text-emerald-500" /> {site.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/#projects" className="btn-primary">
              View case studies <ArrowRight className="size-4" />
            </Link>
            {site.cv ? (
              <a href={site.cv} className="btn-ghost" download>
                Download CV <Download className="size-4" />
              </a>
            ) : (
              <Link href="/#contact" className="btn-ghost">
                Get in touch
              </Link>
            )}
          </div>

          <Socials className="mt-8" />
        </div>

        {/* Code card */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-emerald-500/20 to-sky-500/20 blur-2xl" />
          <div className="animate-float overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-900/10 dark:border-white/10 dark:bg-zinc-900 dark:shadow-black/40">
            <div className="flex items-center gap-2 border-b border-zinc-200 px-4 py-3 dark:border-white/10">
              <span className="size-3 rounded-full bg-red-400" />
              <span className="size-3 rounded-full bg-amber-400" />
              <span className="size-3 rounded-full bg-emerald-400" />
              <span className="ml-3 font-mono text-xs text-zinc-500">about-me.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-zinc-700 dark:text-zinc-300">
              <code>
                <span className="text-violet-600 dark:text-violet-400">const</span>{" "}
                <span className="text-sky-600 dark:text-sky-400">me</span> = {"{"}
                {"\n"}  role: [<S>&quot;Software Engineer&quot;</S>, <S>&quot;Educator&quot;</S>],
                {"\n"}  stack: [<S>&quot;React&quot;</S>, <S>&quot;Next.js&quot;</S>, <S>&quot;Flutter&quot;</S>,
                {"\n"}          <S>&quot;Node.js&quot;</S>, <S>&quot;.NET&quot;</S>, <S>&quot;Python&quot;</S>],
                {"\n"}  builds: [<S>&quot;mobile apps&quot;</S>, <S>&quot;web platforms&quot;</S>],
                {"\n"}  ships: [<S>&quot;AWS&quot;</S>, <S>&quot;Docker&quot;</S>, <S>&quot;Vercel&quot;</S>],
                {"\n"}  community: [<S>&quot;GDSC&quot;</S>, <S>&quot;Kamilimu&quot;</S>, <S>&quot;HealthIT&quot;</S>],
                {"\n"}  based: <S>&quot;Mombasa, KE&quot;</S>,
                {"\n"}  mission: <S>&quot;Build. Teach. Empower.&quot;</S>,
                {"\n"}{"}"};
              </code>
            </pre>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-6">
        <div className="flex flex-wrap gap-2">
          {badges.map((b) => (
            <span key={b} className="chip !px-4 !py-1.5 !text-sm">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function S({ children }: { children: React.ReactNode }) {
  return <span className="text-emerald-600 dark:text-emerald-400">{children}</span>;
}
