import { Mail } from "lucide-react";
import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon, XIcon } from "./icons";

export function Socials({ className = "" }: { className?: string }) {
  const items = [
    { href: site.socials.github, label: "GitHub", Icon: GitHubIcon },
    { href: site.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: site.socials.x, label: "X (Twitter)", Icon: XIcon },
    { href: `mailto:${site.email}`, label: "Email", Icon: Mail },
  ].filter((i) => i.href);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("mailto") ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={label}
          className="grid size-10 place-items-center rounded-full border border-zinc-200 text-zinc-600 transition hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-600 dark:border-white/10 dark:text-zinc-400 dark:hover:text-emerald-400"
        >
          <Icon className="size-4" />
        </a>
      ))}
    </div>
  );
}
