import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { site } from "@/data/site";
import { Reveal } from "../reveal";
import { Socials } from "../socials";

export function ContactSection() {
  return (
    <section id="contact" tabIndex={-1} className="py-24 focus:outline-none">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-zinc-900 px-8 py-16 text-center sm:px-16 dark:bg-zinc-900/60 dark:ring-1 dark:ring-white/10">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-500/40 via-teal-400/30 to-sky-500/40 blur-3xl" />
            <p className="relative mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Contact
            </p>
            <h2 className="relative font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Let&apos;s build something meaningful.
            </h2>
            <p className="relative mx-auto mt-5 max-w-xl text-lg text-zinc-400">
              Have a project, a role, a speaking or mentorship opportunity, or a partnership in
              tech education? I&apos;d love to hear from you.
            </p>
            <div className="relative mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200"
              >
                <Mail className="size-4" /> {site.email}
              </a>
              <a
                href={`tel:${site.phone}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Phone className="size-4" /> {site.phone}
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Connect on LinkedIn <ArrowUpRight className="size-4" />
              </a>
            </div>
            <Socials className="relative mt-8 justify-center [&_a]:border-white/15 [&_a]:text-zinc-300" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
