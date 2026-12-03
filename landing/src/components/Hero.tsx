import type { Messages } from "@/i18n/messages";
import type { Locale } from "@/i18n/locales";
import { buildMailtoHref, buildWhatsAppHref } from "@/lib/site-config";
import { DeviceFrame } from "./DeviceFrame";

export function Hero({ messages, locale, formEnabled }: { messages: Messages; locale: Locale; formEnabled: boolean }) {
  const { hero, contact: labels } = messages;
  const example = { href: "#app", label: hero.example };
  const whatsapp = buildWhatsAppHref(labels.waBody);
  const email = buildMailtoHref(labels.subject, labels.mailBody);
  let contact: { href: string; label: string } | null = null;
  if (whatsapp) {
    contact = { href: whatsapp, label: labels.whatsapp };
  } else if (email) {
    contact = { href: email, label: labels.email };
  } else if (formEnabled) {
    contact = { href: "#contatti", label: hero.demo };
  }
  const primary = contact ?? example;

  return (
    <section
      aria-labelledby="hero-title"
      className="page-container grid justify-items-center gap-6 pt-6 text-center sm:gap-9 sm:pt-10 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-[3.125rem] lg:pt-12 lg:text-left"
    >
      <div className="max-w-[38rem] lg:max-w-none lg:justify-self-stretch">
        <h1 id="hero-title" className="type-display text-foreground">{hero.title}</h1>
        <p className="type-lead mx-auto mt-3.5 max-w-[34rem] lg:mx-0 lg:mt-6">{hero.intro}</p>
        <div className="mt-5 flex flex-col items-center gap-x-6 gap-y-1 sm:flex-row sm:flex-wrap sm:justify-center lg:mt-8 lg:justify-start">
          <a href={primary.href} className="btn btn-gold w-full sm:w-auto">
            {primary.label}
          </a>
          {contact && (
            <a
              href={example.href}
              className="text-link type-note inline-flex min-h-11 items-center px-2"
            >
              {example.label}
            </a>
          )}
        </div>
        <p className="type-note mt-3 lg:mt-4">{contact && hero.quick + " "}{hero.pilot}</p>
      </div>

      <DeviceFrame
        src={`/screens/${locale}/today.png`}
        alt={hero.alt}
        sizes="(min-width: 556px) 379px, 68.3vw"
        priority
        peek
        className="w-[min(72vw,25rem)]"
      />
    </section>
  );
}
