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
          <figure className="mx-auto mt-6 max-w-[34rem]">
            <blockquote className="type-lead">
              <p>
                Ti rispondo io: ho sviluppato Skill Practice per allenarmi
                nella Scuola Chang. Ti mostro l&apos;app in dieci minuti e
                seguo personalmente ogni pilota.
              </p>
            </blockquote>
            <figcaption className="type-note mt-3 text-foreground">
              {siteConfig.founderName || "Chi sviluppa Skill Practice"}
            </figcaption>
          </figure>

          {hasDirectChannel && (
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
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
                  Scrivimi un&apos;email
                </a>
              )}
            </div>
          )}

          {formEnabled && (
            <details
              className="group mt-10 text-left"
              open={!hasDirectChannel || undefined}
            >
              <summary className="type-note mx-auto flex w-fit cursor-pointer list-none items-center gap-2 text-foreground">
                Preferisci lasciare i tuoi dati?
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

          {!hasDirectChannel && !formEnabled && (
            <p className="type-note mt-10">
              I contatti non sono ancora configurati.
            </p>
          )}

          <p className="type-note mt-10">
            Nessuna newsletter: uso i tuoi dati solo per risponderti.{" "}
            <Link href="/privacy" className="text-link">
              Privacy
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
