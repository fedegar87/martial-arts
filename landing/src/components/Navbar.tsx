import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Navbar() {
  return (
    <header className="material-bar sticky top-0 z-30 border-b">
      <div className="page-container flex h-16 items-center justify-between gap-3">
        <Link
          href="/"
          className="type-heading whitespace-nowrap tracking-tight text-foreground no-underline"
        >
          {siteConfig.name}
        </Link>
        <nav
          aria-label="Navigazione principale"
          className="flex items-center gap-6"
        >
          <Link
            href="/#app"
            className="type-note hidden no-underline transition-colors hover:text-foreground md:inline"
          >
            Come funziona
          </Link>
          <Link href="/#contatti" className="btn btn-tint btn-compact">
            <span className="hidden max-[359px]:inline">Pilota</span>
            <span className="max-[359px]:hidden sm:hidden">Pilota gratuito</span>
            <span className="hidden sm:inline">Richiedi il pilota gratuito</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
