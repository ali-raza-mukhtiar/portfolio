import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Selected projects by ${site.name}.`,
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Projects
      </h1>
      
      <ul className="mt-12 space-y-10">
        {projects.map((project) => (
          <li
            key={project.title}
            className="rounded-2xl border border-stone-200/90 bg-white/50 p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900/40"
          >
            <h2 className="text-xl font-semibold text-foreground">
              {project.title}
            </h2>
            <p className="mt-3 text-muted leading-relaxed">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-accent-soft px-3 py-0.5 text-xs font-medium text-accent dark:text-indigo-200"
                >
                  {t}
                </span>
              ))}
            </div>
            {(project.link || project.source) && (
              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent underline-offset-4 hover:underline"
                  >
                    Live demo
                  </a>
                )}
                {project.source && (
                  <a
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-muted underline-offset-4 hover:text-foreground hover:underline"
                  >
                    Source
                  </a>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
      {projects.length === 0 && (
        <p className="mt-12 text-muted">
          No projects yet — add objects to the{" "}
          <code className="rounded bg-stone-200 px-1.5 py-0.5 text-sm dark:bg-stone-800">
            projects
          </code>{" "}
          array in{" "}
          <code className="rounded bg-stone-200 px-1.5 py-0.5 text-sm dark:bg-stone-800">
            lib/projects.ts
          </code>
          .
        </p>
      )}
      <p className="mt-12 text-sm text-muted">
        <Link href="/contact" className="text-accent hover:underline">
          Get in touch
        </Link>{" "}
        if you want to collaborate.
      </p>
    </main>
  );
}
