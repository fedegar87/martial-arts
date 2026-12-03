import type { Messages } from "@/i18n/messages";
import type { Locale } from "@/i18n/locales";
import { ChevronDown, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { buildMailtoHref, buildWhatsAppHref } from "@/lib/site-config";
import { ContactForm } from "./ContactForm";

export function ContactSection({ messages, locale, formEnabled }: { messages: Messages; locale: Locale; formEnabled: boolean }) {
  const c = messages.contact;
  const whatsappHref = buildWhatsAppHref(c.waBody);
  const mailtoHref = buildMailtoHref(c.subject, c.mailBody);
  const hasDirectChannel = Boolean(whatsappHref || mailtoHref);
  if (!hasDirectChannel && !formEnabled) return null;

  return (
    <section
      id="contatti"
      aria-labelledby="contact-title"
      className="page-section scroll-mt-16 border-t border-border"
    >
      <div className="page-container">
        <div className="mx-auto max-w-[40rem] text-center">
          <h2 id="contact-title" className="type-title">{c.title}</h2>
          <p className="type-lead mx-auto mt-6 max-w-[34rem]">{c.intro}</p>

          {hasDirectChannel && (
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  className="btn btn-gold"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {c.whatsapp}
                </a>
              )}
              {mailtoHref && (
                <a
                  href={mailtoHref}
                  className={`btn ${whatsappHref ? "btn-quiet" : "btn-gold"}`}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {c.email}
                </a>
              )}
            </div>
          )}

          {formEnabled && (
            <details
              className="group mt-10 text-left"
              open={!hasDirectChannel || undefined}
            >
              <summary className="type-note mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 px-2 text-foreground">
                {hasDirectChannel ? c.callback : c.details}
                <ChevronDown
                  className="h-4 w-4 text-primary transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="mt-6 rounded-xl border border-border bg-card p-6 sm:p-8">
                <ContactForm locale={locale} labels={messages.form} primary={!hasDirectChannel} />
              </div>
            </details>
          )}

          <p className="type-note mt-10">
            {c.data}{" "}
            <Link href={`/${locale}/privacy`} className="text-link">
              {messages.nav.privacy}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
