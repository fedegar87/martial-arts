import { buildMailtoHref, buildWhatsAppHref } from "@/lib/site-config";
import { DeviceFrame } from "./DeviceFrame";

export function Hero({ formEnabled }: { formEnabled: boolean }) {
  const whatsapp = buildWhatsAppHref();
  const email = buildMailtoHref();
  let action = { href: "#app", label: "Guarda le schermate" };
  if (whatsapp) {
    action = { href: whatsapp, label: "Scrivimi su WhatsApp" };
  } else if (email) {
    action = { href: email, label: "Scrivimi un’email" };
  } else if (formEnabled) {
    action = { href: "#contatti", label: "Contattami per il pilota" };
  }

  return (
    <section
      aria-labelledby="hero-title"
      className="page-container grid justify-items-center gap-6 pt-6 text-center sm:gap-9 sm:pt-10 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-[3.125rem] lg:pt-12 lg:text-left"
    >
      <div className="max-w-[38rem] lg:max-w-none lg:justify-self-stretch">
        <h1 id="hero-title" className="type-display text-foreground">
          Il quaderno tecnico digitale della tua scuola.
        </h1>
        <p className="type-lead mx-auto mt-3.5 max-w-[32rem] lg:mx-0 lg:mt-6">
          Gli allievi di Kung Fu Chang ritrovano sul telefono i tuoi video e le
          tecniche da ripassare tra una lezione e l’altra.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:mt-8 lg:justify-start">
          <a href={action.href} className="btn btn-gold w-full sm:w-auto">
            {action.label}
          </a>
          {whatsapp && email && (
            <a
              href={email}
              className="text-link type-note hidden min-h-11 items-center lg:inline-flex"
            >
              Scrivimi un’email
            </a>
          )}
        </div>
        <p className="type-note mt-3 lg:mt-4">
          Pilota gratuito di 30 giorni per{" "}
          <span className="whitespace-nowrap">5–15 allievi</span>.
        </p>
      </div>

      <DeviceFrame
        src="/screens/today.png"
        alt="Schermata Allenamento di Skill Practice: la forma del giorno in Focus con la nota del maestro e il contatore delle ripetizioni, due su tre."
        sizes="(min-width: 556px) 379px, 68.3vw"
        priority
        peek
        className="w-[min(72vw,25rem)]"
      />
    </section>
  );
}
