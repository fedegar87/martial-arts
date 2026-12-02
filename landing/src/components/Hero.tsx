import { buildMailtoHref, buildWhatsAppHref } from "@/lib/site-config";
import { DeviceFrame } from "./DeviceFrame";

const EXAMPLE = { href: "#app", label: "Guarda un esempio" };

export function Hero({ formEnabled }: { formEnabled: boolean }) {
  const whatsapp = buildWhatsAppHref();
  const email = buildMailtoHref();
  let contact: { href: string; label: string } | null = null;
  if (whatsapp) {
    contact = { href: whatsapp, label: "Scrivimi su WhatsApp" };
  } else if (email) {
    contact = { href: email, label: "Scrivimi un’email" };
  } else if (formEnabled) {
    contact = { href: "#contatti", label: "Chiedi la demo" };
  }
  const primary = contact ?? EXAMPLE;

  return (
    <section
      aria-labelledby="hero-title"
      className="page-container grid justify-items-center gap-6 pt-6 text-center sm:gap-9 sm:pt-10 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-[3.125rem] lg:pt-12 lg:text-left"
    >
      <div className="max-w-[38rem] lg:max-w-none lg:justify-self-stretch">
        <h1 id="hero-title" className="type-display text-foreground">
          Il video giusto per il grado di ogni allievo.
        </h1>
        <p className="type-lead mx-auto mt-3.5 max-w-[34rem] lg:mx-0 lg:mt-6">
          Tra una lezione e l’altra i video si perdono nelle chat e il
          programma resta in un PDF. Con Skill Practice gli allievi di Kung Fu
          Chang ritrovano sul telefono le tue forme, i tuoi video e le tue
          note, fino al grado che stanno preparando.
        </p>
        <div className="mt-5 flex flex-col items-center gap-x-6 gap-y-1 sm:flex-row sm:flex-wrap sm:justify-center lg:mt-8 lg:justify-start">
          <a href={primary.href} className="btn btn-gold w-full sm:w-auto">
            {primary.label}
          </a>
          {contact && (
            <a
              href={EXAMPLE.href}
              className="text-link type-note inline-flex min-h-11 items-center px-2"
            >
              {EXAMPLE.label}
            </a>
          )}
        </div>
        <p className="type-note mt-3 lg:mt-4">
          {contact && "Ti mostro l’app in dieci minuti. "}
          Pilota gratuito di 30 giorni per{" "}
          <span className="whitespace-nowrap">5–15 allievi</span> maggiorenni:
          programma e video li carico io.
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
