import { ChevronDown, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import {
  buildMailtoHref,
  buildWhatsAppHref,
  siteConfig,
} from "@/lib/site-config";
import { ContactForm } from "./ContactForm";

export function ContactSection({ formEnabled }: { formEnabled: boolean }) {
  const whatsappHref = buildWhatsAppHref();
  const mailtoHref = buildMailtoHref();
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
          <h2 id="contact-title" className="type-title">
            Proviamola nella tua scuola.
          </h2>
          <p className="type-lead mx-auto mt-6 max-w-[34rem]">
            Ho sviluppato Skill Practice per allenarmi nella Scuola Chang.
            Ti rispondo di persona e ti mostro l’app in dieci minuti.
          </p>
          {siteConfig.founderName && (
            <p className="type-note mt-3 text-foreground">{siteConfig.founderName}</p>
          )}

          {hasDirectChannel && (
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  className="btn btn-gold"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Scrivimi su WhatsApp
                </a>
              )}
              {mailtoHref && (
                <a
                  href={mailtoHref}
                  className={`btn ${whatsappHref ? "btn-quiet" : "btn-gold"}`}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Scrivimi un’email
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
                {hasDirectChannel ? "Preferisci che ti ricontatti?" : "Lascia un recapito"}
                <ChevronDown
                  className="h-4 w-4 text-primary transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="mt-6 rounded-xl border border-border bg-card p-6 sm:p-8">
                <ContactForm primary={!hasDirectChannel} />
              </div>
            </details>
          )}

          <p className="type-note mt-10">
            Uso i tuoi dati solo per risponderti.{" "}
            <Link href="/privacy" className="text-link">
              Privacy
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
