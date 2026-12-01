import { Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { buildMailtoHref, buildWhatsAppHref } from "@/lib/site-config";
import { ContactForm } from "./ContactForm";

export function ContactSection({ formEnabled }: { formEnabled: boolean }) {
  const whatsappHref = buildWhatsAppHref();
  const mailtoHref = buildMailtoHref();
  const hasDirectChannel = Boolean(whatsappHref || mailtoHref);

  return (
    <section
      id="contatti"
      className="scroll-mt-20 border-t border-border/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <h2 className="font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
          Proviamola nella tua scuola.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Scrivimi: ti mostro l&apos;app in dieci minuti e prepariamo insieme
          il pilota.
        </p>

        {hasDirectChannel && (
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Scrivimi su WhatsApp</span>
              </a>
            )}
            {mailtoHref && (
              <a
                href={mailtoHref}
                className={whatsappHref ? "btn-outline" : "btn-primary"}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Scrivimi un&apos;email</span>
              </a>
            )}
          </div>
        )}

        {formEnabled && (
          <details
            className="mt-8 text-left"
            open={!hasDirectChannel || undefined}
          >
            <summary className="cursor-pointer text-center text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground">
              Preferisci lasciare i tuoi dati?
            </summary>
            <div className="surface-card mt-5 rounded-xl p-6">
              <ContactForm />
            </div>
          </details>
        )}

        {!hasDirectChannel && !formEnabled && (
          <p className="mt-8 text-sm text-muted-foreground">
            I contatti non sono ancora configurati.
          </p>
        )}

        <p className="mt-8 text-sm text-muted-foreground">
          Nessuna newsletter: uso i tuoi dati solo per risponderti.{" "}
          <Link
            href="/privacy"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Privacy
          </Link>
        </p>
      </div>
    </section>
  );
}
