import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-200/80 py-8 dark:border-stone-800/80">
      <div className="mx-auto max-w-3xl px-4 text-center text-sm text-muted sm:px-6">
        © {new Date().getFullYear()} {site.name}. Built with Next.js.
      </div>
    </footer>
  );
}
