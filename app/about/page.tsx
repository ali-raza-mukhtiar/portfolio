import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name} — ${site.role}.`,
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        About
      </h1>
      <p className="mt-2 text-sm text-muted">{site.role}</p>
      <div className="mt-10 space-y-6 text-muted leading-relaxed">
        <p>
          I&apos;m{" "}
          <strong className="font-medium text-foreground">{site.name}</strong>, a{" "}
          {site.role}. I work across MongoDB, Express, React, and Node to design
          and ship full stack web applications.
        </p>
        <p>
          Add more detail here: your background, favorite tools, and what
          you&apos;re looking for next.
        </p>
      </div>
    </main>
  );
}
