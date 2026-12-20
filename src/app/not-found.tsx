import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
      <p className="font-mono text-sm text-emerald-500">404</p>
      <h1 className="mt-3 font-display text-4xl font-bold text-zinc-900 dark:text-white">
        Page not found
      </h1>
      <p className="mt-3">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="btn-primary mt-8">
        Back home
      </Link>
    </section>
  );
}
