import Image from "next/image";
import { Code2, GraduationCap } from "lucide-react";
import { site } from "@/data/site";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

export function About() {
  return (
    <section id="about" tabIndex={-1} className="py-24 focus:outline-none">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="About me" title="Engineer by craft, educator at heart." />

        <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
          <Reveal>
            <div className="relative mx-auto aspect-[552/588] w-full max-w-xs overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10">
              {site.logo ? (
                <Image
                  src={site.logo}
                  alt={`${site.name} logo: an elephant emblem`}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              ) : (
                <div className="flex size-full items-center justify-center bg-gradient-to-br from-emerald-500 via-teal-500 to-sky-600">
                  <span className="font-display text-7xl font-bold text-white/90">
                    {site.initials}
                  </span>
                </div>
              )}
            </div>
          </Reveal>

          <div>
            <Reveal className="space-y-5 text-lg leading-relaxed">
              <p>
                I am a <strong className="text-zinc-900 dark:text-white">full-stack software engineer</strong>{" "}
                with experience building mobile and web applications, from emergency response apps
                to proposal management platforms and institutional websites. I mostly work with{" "}
                <strong className="text-zinc-900 dark:text-white">Flutter, React, Python and Java</strong>,
                and I use Git for everything. I also build with{" "}
                <strong className="text-zinc-900 dark:text-white">Next.js, Node.js, C# / .NET Core and GraphQL</strong>,
                test with xUnit, and ship to AWS, Docker, Vercel, Render and DigitalOcean with GitHub
                Actions.
              </p>
              <p>
                As a Software Developer Intern with{" "}
                <strong className="text-zinc-900 dark:text-white">USAID HealthIT</strong> at MMUST, I
                deployed and supported KenyaEMR in health facilities across four counties and helped
                develop and test eCHIS.
              </p>
              <p>
                I am also a <strong className="text-zinc-900 dark:text-white">teacher</strong>. At Moi
                Forces Academy, Mombasa, I teach Computer Studies and Mathematics and serve as Head of
                Studies for Computer Studies. Before that I trained Diploma and Certificate in ICT
                students at Bravo Technical College.
              </p>
              <p>
                I am a graduate of Masinde Muliro University of Science and Technology, a{" "}
                <strong className="text-zinc-900 dark:text-white">Kamilimu Cohort 7 Alumni</strong> with
                two awards, and a <strong className="text-zinc-900 dark:text-white">Future Africa Scholar</strong>.
                I care about using technology to solve real problems, and I am a passionate advocate
                for tech mentorship and education, helping the next generation of African
                technologists get started.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <Reveal delay={100} className="card p-6">
                <Code2 className="mb-4 size-6 text-emerald-500" />
                <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-white">
                  I build
                </h3>
                <p className="mt-2">
                  Cross-platform mobile apps, web platforms and websites, from first sketches through
                  to deployment.
                </p>
              </Reveal>
              <Reveal delay={200} className="card p-6">
                <GraduationCap className="mb-4 size-6 text-sky-500" />
                <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-white">
                  I teach
                </h3>
                <p className="mt-2">
                  Computer Studies, Mathematics and ICT, with practical, project-based lessons that
                  build real problem-solvers.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
