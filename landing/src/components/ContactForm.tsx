"use client";

import type { Messages } from "@/i18n/messages";
import type { Locale } from "@/i18n/locales";
import { CheckCircle2 } from "lucide-react";
import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { sendContactForm } from "@/app/[locale]/richiesta/actions";
import { contactFields, type ContactField } from "@/lib/contact-form";

type Feedback =
  | { kind: "sent" }
  | { kind: "error"; message: string; field?: ContactField };

export function ContactForm({ primary, labels, locale }: { primary: boolean; labels: Messages["form"]; locale: Locale }) {
  // Prima dell’idratazione il browser invia un POST a una pagina con lo stesso modulo.
  const [nativeResult, action] = useActionState(sendContactForm, null, `/${locale}/richiesta`);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const noticeRef = useRef<HTMLParagraphElement>(null);
  const result = feedback ?? nativeResult;
  const error = result?.kind === "error" ? result : null;

  useEffect(() => {
    if (!feedback) return;
    const field = feedback.kind === "error" && feedback.field
      ? formRef.current?.elements.namedItem(feedback.field)
      : null;
    if (field instanceof HTMLInputElement) field.focus();
    else noticeRef.current?.focus();
  }, [feedback]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const payload = Object.fromEntries(new FormData(event.currentTarget));
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept-Language": locale },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (response.ok && data.status === "sent") {
        setFeedback({ kind: "sent" });
      } else {
        setFeedback({
          kind: "error",
          message: data.error || `${labels.failed} ${labels.retry}`,
          field: data.field,
        });
      }
    } catch {
      setFeedback({ kind: "error", message: `${labels.failed} ${labels.network}` });
    } finally {
      setSending(false);
    }
  }

  if (result?.kind === "sent") {
    return (
      <div role="status" className="flex items-start gap-3">
        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[var(--status-success)]" aria-hidden="true" />
        <p ref={noticeRef} tabIndex={-1} className="type-body text-foreground">{labels.success}</p>
      </div>
    );
  }

  const defaults = nativeResult?.kind === "error" ? nativeResult.values : undefined;
  return (
    <form noValidate ref={formRef} action={action} onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="locale" value={locale} />
      <div hidden aria-hidden="true">
        <label htmlFor="contact-website">{labels.website}</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {contactFields.map(({ name, autoComplete, maxLength }) => {
        const invalid = error?.field === name;
        const fieldId = `contact-${name}`;
        return (
          <div className="space-y-2" key={name}>
            <label htmlFor={fieldId} className="type-note block text-foreground">{labels[name]}</label>
            <input
              id={fieldId}
              name={name}
              type="text"
              required
              autoComplete={autoComplete}
              maxLength={maxLength}
              defaultValue={defaults?.[name]}
              autoFocus={nativeResult?.kind === "error" && nativeResult.field === name}
              aria-invalid={invalid || undefined}
              aria-describedby={invalid ? "contact-error" : undefined}
              className="min-h-12 w-full rounded-lg border border-[var(--field-border)] bg-[var(--surface-inset)] px-4 text-base text-foreground focus:border-primary"
            />
            {invalid && <p id="contact-error" role="alert" className="type-note text-[var(--status-error-text)]">{error.message}</p>}
          </div>
        );
      })}
      {error && !error.field && (
        <p ref={noticeRef} tabIndex={-1} role="alert" className="type-note text-[var(--status-error-text)]">{error.message}</p>
      )}
      <button type="submit" disabled={sending} className={`btn w-full ${primary ? "btn-gold" : "btn-quiet"}`}>
        {sending ? labels.sending : labels.send}
      </button>
    </form>
  );
}
