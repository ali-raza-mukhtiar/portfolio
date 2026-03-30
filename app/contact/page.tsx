import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name}.`,
};

const email = "webdev.aliraza@gmail.com";
const links = [
  { label: "GitHub", href: "https://github.com/ali-raza-mukhtiar" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-ali-raza-56a47b359",
  },
  { label: "X", href: "https://x.com/muhamma88258793" },
] as const;

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Contact
      </h1>
      <p className="mt-2 text-muted">
        Reach out by email or connect on GitHub, LinkedIn, or X.
      </p>
      <div className="mt-12 rounded-2xl border border-stone-200/90 bg-white/50 p-8 dark:border-stone-800 dark:bg-stone-900/40">
        <p className="text-sm font-medium text-muted">Email</p>
        <a
          href={`mailto:${email}`}
          className="mt-2 inline-block text-lg font-medium text-accent hover:underline"
        >
          {email}
        </a>
        <div className="mt-10 border-t border-stone-200 pt-8 dark:border-stone-700">
          <p className="text-sm font-medium text-muted">Elsewhere</p>
          <ul className="mt-3 space-y-2">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline-offset-4 hover:text-accent hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
