import type { Messages } from "@/i18n/messages";
import type { Locale } from "@/i18n/locales";
import { LanguageSwitcher } from "./LanguageSwitcher";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Navbar({ messages, locale, formEnabled, path = "" }: { messages: Messages; locale: Locale; formEnabled: boolean; path?: string }) {
  const hasContact = Boolean(
    siteConfig.whatsappNumber || siteConfig.contactEmail || formEnabled,
  );

  return (
    <header className="material-bar sticky top-0 z-30 border-b">
      <div className="page-container !px-3 sm:!px-[var(--page-gutter)] flex h-16 items-center justify-between gap-1 sm:gap-3">
        <Link
          href={`/${locale}`}
          className="type-heading inline-flex min-h-11 items-center whitespace-nowrap tracking-tight text-foreground no-underline"
        >
          {siteConfig.name}
        </Link>
        <nav
          aria-label={messages.nav.main}
          className="flex items-center gap-1 sm:gap-4"
        >
          {hasContact && (
            <Link
              href={`/${locale}#app`}
              className="type-note hidden sm:inline-flex min-h-11 items-center no-underline transition-colors hover:text-foreground"
            >
              {messages.nav.how}
            </Link>
          )}
          <Link
            href={`/${locale}#${hasContact ? "contatti" : "app"}`}
            className="btn btn-tint btn-compact"
          >
            {hasContact ? messages.nav.contact : messages.nav.screens}
          </Link>
          <LanguageSwitcher locale={locale} label={messages.nav.language} path={path} />
        </nav>
      </div>
    </header>
  );
}
