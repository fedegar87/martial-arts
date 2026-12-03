import type { Messages } from "@/i18n/messages";
import type { Locale } from "@/i18n/locales";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Footer({ messages, locale }: { messages: Messages; locale: Locale }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <div className="page-container type-note flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <p>
          © {year} {siteConfig.name}
        </p>
        <nav aria-label={messages.nav.links} className="flex flex-wrap gap-6">
          <Link href={`/${locale}/privacy`} className="text-link">
            {messages.nav.privacy}
          </Link>
          {siteConfig.contactEmail && (
            <a href={`mailto:${siteConfig.contactEmail}`} className="text-link">
              {siteConfig.contactEmail}
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
