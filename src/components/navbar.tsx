"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { ThemeToggle } from "./theme-toggle";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "leadership", label: "Leadership" },
];

const SUPPORTS_SCROLL_TIMELINE = "(animation-timeline: scroll()) and (animation-range: 0% 100%)";

export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  // Same-page fragments on the home page let the browser track them natively.
  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Header background: done in CSS with a scroll-driven animation where
  // supported; this listener is the fallback for other browsers.
  useEffect(() => {
    if (CSS.supports(SUPPORTS_SCROLL_TIMELINE)) return;
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scrollspy: mirror the section in view into aria-current.
  useEffect(() => {
    if (!onHome) {
      setActive(null);
      return;
    }

    if (CSS.supports("scroll-target-group: auto")) {
      const sync = () => {
        const current = document.querySelector<HTMLAnchorElement>(".nav-links a:target-current");
        setActive(current?.hash.slice(1) ?? null);
      };
      sync();
      document.addEventListener("scrollend", sync);
      return () => document.removeEventListener("scrollend", sync);
    }

    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [onHome]);

  const solid = scrolled || open;

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        open ? "is-open" : ""
      } ${
        solid
          ? "border-zinc-200/70 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/75"
          : "border-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-white"
          onClick={() => setOpen(false)}
        >
          {site.logo ? (
            <Image
              src={site.logo}
              alt={`${site.name}, home`}
              width={48}
              height={Math.round((48 * site.logoSize.height) / site.logoSize.width)}
              loading="eager"
              className="h-12 w-auto rounded-xl"
            />
          ) : (
            site.initials
          )}
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <ul className="nav-links flex items-center gap-1">
            {sections.map((s) => (
              <li key={s.id}>
                <Link
                  href={href(s.id)}
                  aria-current={active === s.id ? "true" : undefined}
                  className="nav-link rounded-full px-3.5 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-white"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="ml-2 flex items-center gap-2">
            <ThemeToggle />
            <Link href={href("contact")} className="btn-primary !py-2">
              Let&apos;s talk
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="grid size-9 place-items-center rounded-full border border-zinc-200 text-zinc-700 dark:border-white/10 dark:text-zinc-300"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-zinc-200/70 px-6 pb-6 pt-2 md:hidden dark:border-white/10"
        >
          <ul className="flex flex-col">
            {[...sections, { id: "contact", label: "Contact" }].map((s) => (
              <li key={s.id}>
                <Link
                  href={href(s.id)}
                  aria-current={active === s.id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                  className="block border-b border-zinc-100 py-3 text-base font-medium text-zinc-800 dark:border-white/5 dark:text-zinc-200"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
