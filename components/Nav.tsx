 "use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-background/80 backdrop-blur-md dark:border-stone-800/80">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          {site.name}
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-stone-200/80 bg-background/50 text-foreground transition hover:bg-background/80 dark:border-stone-800/80 sm:hidden"
          >
            {/* Simple hamburger icon */}
            <span className="sr-only">Menu</span>
            <div className="flex flex-col items-center justify-center gap-[3px]">
              <span className="h-[2px] w-4 rounded bg-foreground" />
              <span className="h-[2px] w-4 rounded bg-foreground" />
              <span className="h-[2px] w-4 rounded bg-foreground" />
            </div>
          </button>

          <nav className="hidden items-center gap-1 sm:flex sm:gap-4">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="rounded-md px-2 py-1.5 text-sm text-muted transition-colors hover:bg-accent-soft hover:text-accent dark:hover:text-foreground"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="sm:hidden border-t border-stone-200/80 bg-background/90 px-4 py-3 backdrop-blur-md dark:border-stone-800/80"
        >
          <div className="flex flex-col gap-2">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/90 transition hover:bg-accent-soft dark:hover:bg-stone-900"
              >
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
