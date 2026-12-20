import { site } from "@/data/site";
import { Socials } from "./socials";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <p className="text-sm">
          © {new Date().getFullYear()} {site.name}. 
        </p>
        <Socials />
      </div>
    </footer>
  );
}
