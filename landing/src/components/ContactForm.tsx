"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

const fieldClassName =
  "min-h-12 w-full rounded-md border border-border bg-[#060505] px-3.5 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none";

export function ContactForm() {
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
      <div role="status" className="flex items-start gap-3 py-2">
        <CheckCircle2
          className="mt-0.5 h-5 w-5 shrink-0 text-[#2ea869]"
          aria-hidden="true"
        />
        <p className="text-base leading-relaxed text-foreground">
          Richiesta ricevuta. Ti ricontatto io per fissare una breve
          dimostrazione.
        </p>
      </div>
    );
  }

  const sending = status.kind === "sending";

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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

      <div className="space-y-1.5">
        <label htmlFor="contact-name" className="block text-sm font-medium">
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

      <div className="space-y-1.5">
        <label htmlFor="contact-school" className="block text-sm font-medium">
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

      <div className="space-y-1.5">
        <label htmlFor="contact-channel" className="block text-sm font-medium">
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
          className="rounded-md border border-[#e26a6a]/40 bg-[#a82828]/15 px-3.5 py-2.5 text-sm text-[#e26a6a]"
        >
          {status.message}
        </p>
      )}

      <button type="submit" disabled={sending} className="btn-primary w-full">
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{sending ? "Invio in corso…" : "Invia la richiesta"}</span>
      </button>
    </form>
  );
}
