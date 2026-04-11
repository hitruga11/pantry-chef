import { Github, Utensils } from "lucide-react";
import Link from "next/link";
import { uiCopy } from "@/lib/ui-copy";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Navbar = () => (
  <header className="fixed inset-x-0 top-0 z-50 border-b border-stone-200/80 bg-white/90 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/90">
    <nav
      className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      aria-label="Основная навигация"
    >
      <Link
        href="/"
        className="flex items-center gap-2 text-orange-500 transition hover:text-orange-600"
      >
        <Utensils className="h-7 w-7 shrink-0" strokeWidth={2.25} aria-hidden />
        <span className="text-lg font-bold tracking-tight">
          {uiCopy.nav.brandName}
        </span>
      </Link>
      <div className="flex items-center gap-1 sm:gap-2">
        <ThemeToggle />
        <a
          href={uiCopy.links.githubRepo}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-200 dark:hover:bg-stone-800 dark:hover:text-white"
        >
          <Github className="h-5 w-5 shrink-0" aria-hidden />
          <span className="hidden sm:inline">{uiCopy.nav.githubLabel}</span>
        </a>
      </div>
    </nav>
  </header>
);
