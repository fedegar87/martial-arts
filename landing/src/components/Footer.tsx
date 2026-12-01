import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border/70 bg-[#0a0908] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-xl font-semibold text-foreground">
            {siteConfig.name}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Pratica guidata per scuole di Kung Fu tradizionale · © {year}
          </p>
        </div>

        <nav
          aria-label="Link di chiusura"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-muted-foreground"
        >
          <a
            href="#funzionalita"
            className="transition-colors hover:text-foreground"
          >
            L&apos;app
          </a>
          <a href="#pilota" className="transition-colors hover:text-foreground">
            Pilota
          </a>
          <a
            href="#contatti"
            className="transition-colors hover:text-foreground"
          >
            Contatti
          </a>
          <Link
            href="/privacy"
            className="transition-colors hover:text-foreground"
          >
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
