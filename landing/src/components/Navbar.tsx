import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Navbar({ formEnabled }: { formEnabled: boolean }) {
  const hasContact = Boolean(
    siteConfig.whatsappNumber || siteConfig.contactEmail || formEnabled,
  );

  return (
    <header className="material-bar sticky top-0 z-30 border-b">
      <div className="page-container flex h-16 items-center justify-between gap-3">
        <Link
          href="/"
          className="type-heading inline-flex min-h-11 items-center whitespace-nowrap tracking-tight text-foreground no-underline"
        >
          {siteConfig.name}
        </Link>
        <nav
          aria-label="Navigazione principale"
          className="flex items-center gap-4 sm:gap-6"
        >
          {hasContact && (
            <Link
              href="/#app"
              className="type-note inline-flex min-h-11 items-center no-underline transition-colors hover:text-foreground"
            >
              <span className="md:hidden">Esempio</span>
              <span className="hidden md:inline">Come funziona</span>
            </Link>
          )}
          <Link
            href={hasContact ? "/#contatti" : "/#app"}
            className="btn btn-tint btn-compact"
          >
            {hasContact ? "Contatti" : "Schermate"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
