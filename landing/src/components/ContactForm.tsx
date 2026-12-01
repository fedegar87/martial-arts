"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

const fieldClassName =
  "min-h-12 w-full rounded-lg border border-border bg-[var(--surface-inset)] px-4 text-base text-foreground placeholder:text-muted-foreground focus:border-primary";

const labelClassName = "type-note block text-foreground";

export function ContactForm({ primary }: { primary: boolean }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    setStatus({ kind: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!response.ok) {
        setStatus({
          kind: "error",
          message: result.error ?? "Controlla i campi e riprova.",
        });
        return;
      }
      form.reset();
      setStatus({ kind: "sent" });
    } catch {
      setStatus({
        kind: "error",
        message: "Connessione non riuscita. Riprova tra qualche minuto.",
      });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="flex items-start gap-3">
        <CheckCircle2
          className="mt-1 h-5 w-5 shrink-0 text-[var(--status-success)]"
          aria-hidden="true"
        />
        <p className="type-body text-foreground">
          Richiesta ricevuta. Ti ricontatto io per fissare una breve
          dimostrazione.
        </p>
      </div>
    );
  }

  const sending = status.kind === "sending";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div hidden aria-hidden="true">
        <label htmlFor="contact-website">Sito web</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-name" className={labelClassName}>
          Nome e cognome
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className={fieldClassName}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-school" className={labelClassName}>
          Scuola e città
        </label>
        <input
          id="contact-school"
          name="school"
          type="text"
          required
          autoComplete="organization"
          placeholder="ASD Kung Fu · Milano"
          className={fieldClassName}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-channel" className={labelClassName}>
          Email o numero WhatsApp
        </label>
        <input
          id="contact-channel"
          name="contact"
          type="text"
          required
          inputMode="email"
          autoComplete="email"
          className={fieldClassName}
        />
      </div>

      {status.kind === "error" && (
        <p
          role="alert"
          className="type-note rounded-lg border border-[var(--status-error-text)]/40 bg-[var(--status-error-text)]/10 px-4 py-3 text-[var(--status-error-text)]"
        >
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className={`btn w-full ${primary ? "btn-gold" : "btn-quiet"}`}
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {sending ? "Invio in corso…" : "Invia la richiesta"}
      </button>
    </form>
  );
}
