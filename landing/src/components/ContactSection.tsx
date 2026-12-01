"use client";

import { CheckCircle2, Copy, Mail, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  buildMailtoHref,
  buildWhatsAppHref,
  siteConfig,
} from "@/lib/site-config";

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "sent" }
  | { kind: "fallback"; summaryText: string; notice?: string }
  | { kind: "error"; message: string };

export function ContactSection() {
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<SubmitState>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  const directWhatsAppHref = buildWhatsAppHref();
  const directMailtoHref = siteConfig.contactEmail ? buildMailtoHref() : "";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ kind: "submitting" });
    setCopied(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          school,
          contact,
          message,
          website,
        }),
      });

      const data = (await response.json()) as {
        status?: "sent" | "fallback";
        summaryText?: string;
        notice?: string;
        error?: string;
      };

      if (!response.ok) {
        setState({
          kind: "error",
          message: data.error ?? "Controlla i campi e riprova.",
        });
        return;
      }

      if (data.status === "sent") {
        setState({ kind: "sent" });
        setName("");
        setSchool("");
        setContact("");
        setMessage("");
        return;
      }

      setState({
        kind: "fallback",
        summaryText: data.summaryText ?? "",
        notice: data.notice,
      });
    } catch {
      setState({
        kind: "error",
        message:
          "Errore di connessione. Riprova tra poco oppure scrivici su WhatsApp.",
      });
    }
  }

  async function copySummary(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contatti"
      className="scroll-mt-20 border-t border-border/70 bg-[#0d0c0b]/80 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="section-label">Contatto diretto</p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Proviamola nella tua palestra.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Scrivici su WhatsApp per vederla in 10 minuti, oppure lascia i tuoi
            riferimenti qui accanto per preparare la prova gratuita di 30
            giorni.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href={directWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary justify-center sm:w-auto lg:w-full"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Scrivici su WhatsApp</span>
            </a>

            {directMailtoHref && (
              <a
                href={directMailtoHref}
                className="btn-outline justify-center sm:w-auto lg:w-full"
              >
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{siteConfig.contactEmail}</span>
              </a>
            )}
          </div>

          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
            Risposta diretta da chi sviluppa l&apos;app, praticante di Kung Fu
            tradizionale. Nessuna newsletter automatica.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="surface-card-focus rounded-xl p-6 sm:p-8">
            {state.kind === "sent" ? (
              <div className="space-y-4 py-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#2ea869]/50 bg-[#2ea869]/15 text-[#2ea869]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-display text-3xl font-semibold text-foreground">
                  Richiesta ricevuta
                </h3>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
                  Grazie. Ti ricontatteremo al più presto per concordare una
                  breve dimostrazione o preparare il pilota della tua scuola.
                </p>
                <button
                  type="button"
                  onClick={() => setState({ kind: "idle" })}
                  className="btn-outline mt-2"
                >
                  Nuova richiesta
                </button>
              </div>
            ) : state.kind === "fallback" ? (
              <div className="space-y-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    Messaggio pronto per l&apos;invio
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {state.notice ??
                      "Invia con un tocco sul canale che preferisci:"}
                  </p>
                </div>

                <pre className="surface-inset max-h-40 overflow-auto whitespace-pre-wrap rounded-md p-3.5 font-mono text-xs leading-relaxed text-muted-foreground">
                  {state.summaryText}
                </pre>

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={buildWhatsAppHref(state.summaryText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex-1"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Invia su WhatsApp</span>
                  </a>
                  {siteConfig.contactEmail && (
                    <a
                      href={buildMailtoHref({
                        subject: `Richiesta pilota Skill Practice — ${school || "Scuola"}`,
                        body: state.summaryText,
                      })}
                      className="btn-outline flex-1"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Apri email</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => copySummary(state.summaryText)}
                    className="btn-outline"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{copied ? "Copiato" : "Copia"}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setState({ kind: "idle" })}
                  className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
                >
                  Modifica i dati
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-muted-foreground"
                    >
                      Nome e cognome
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Marco Rossi"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="min-h-11 w-full rounded-md border border-border bg-[#060505] px-3.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-school"
                      className="block text-xs font-medium text-muted-foreground"
                    >
                      Scuola e città
                    </label>
                    <input
                      id="contact-school"
                      name="school"
                      type="text"
                      required
                      placeholder="ASD Kung Fu Chang · Milano"
                      value={school}
                      onChange={(e) => setSchool(e.target.value)}
                      className="min-h-11 w-full rounded-md border border-border bg-[#060505] px-3.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-channel"
                    className="block text-xs font-medium text-muted-foreground"
                  >
                    Email o numero WhatsApp
                  </label>
                  <input
                    id="contact-channel"
                    name="contact"
                    type="text"
                    required
                    placeholder="nome@scuola.it oppure +39 340 ..."
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="min-h-11 w-full rounded-md border border-border bg-[#060505] px-3.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-muted-foreground"
                  >
                    Nota opzionale
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={2}
                    placeholder="Stile praticato o numero indicativo di allievi"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-md border border-border bg-[#060505] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
                  />
                </div>

                {state.kind === "error" && (
                  <p
                    role="alert"
                    className="rounded-md border border-[#e26a6a]/40 bg-[#a82828]/15 px-3.5 py-2.5 text-sm text-[#e26a6a]"
                  >
                    {state.message}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={state.kind === "submitting"}
                    className="btn-primary w-full sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {state.kind === "submitting"
                        ? "Invio in corso..."
                        : "Invia richiesta pilota"}
                    </span>
                  </button>
                  <p className="text-xs text-muted-foreground">
                    30 giorni gratuiti, zero vincoli.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
