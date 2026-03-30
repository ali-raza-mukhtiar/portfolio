import Link from "next/link";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-16 sm:px-6 sm:py-24">
      <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
        {site.role}
      </p>
      <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        Hi, I&apos;m{" "}
        <span className="bg-gradient-to-r from-accent to-violet-500 bg-clip-text text-transparent dark:from-indigo-300 dark:to-violet-300">
          {site.name}
        </span>
        .
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
        I&apos;m a {site.role}. This site is my portfolio — browse projects,
        read about me, or get in touch.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/projects"
          className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:opacity-90 dark:bg-indigo-500 dark:text-stone-950"
        >
          View projects
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-transparent px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-stone-100 dark:border-stone-600 dark:hover:bg-stone-900"
        >
          Contact
        </Link>
      </div>
    </main>
  );
}
