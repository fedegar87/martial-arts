import { ChevronDown, Layers, Shield, Smartphone } from "lucide-react";
import { faqEntries } from "@/lib/site-config";

const pillars = [
  {
    Icon: Shield,
    title: "Accesso chiuso, solo su invito",
    description:
      "Nessuna iscrizione pubblica né social: il maestro invita gli allievi con il loro grado già assegnato.",
  },
  {
    Icon: Layers,
    title: "Solo didattica, zero gestionale",
    description:
      "Non tocca quote, fatture o certificati medici. Si occupa esclusivamente della pratica tecnica tra le lezioni.",
  },
  {
    Icon: Smartphone,
    title: "Sul telefono senza Store",
    description:
      "Si installa da browser su iPhone e Android in due tocchi, con promemoria e interfaccia in italiano e francese.",
  },
] as const;

const pilotSteps = [
  {
    step: "01",
    title: "Condividi 1 o 2 gradi",
    description:
      "Basta un PDF o elenco già esistente del programma con i link ai tuoi video di riferimento.",
  },
  {
    step: "02",
    title: "Prepariamo la tua scuola",
    description:
      "Configuriamo noi livelli, discipline e inviti per un piccolo gruppo di 5-15 allievi o istruttori.",
  },
  {
    step: "03",
    title: "La provate per 30 giorni",
    description:
      "Valuti sul campo se gli allievi praticano con più continuità, gratuitamente e senza alcun vincolo.",
  },
] as const;

export function PilotStepsAndFaq() {
  return (
    <>
      <section className="border-t border-border/70 bg-[#0d0c0b]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3 md:gap-10">
            {pillars.map(({ Icon, title, description }) => (
              <div key={title} className="space-y-2.5">
                <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  {title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="pilota"
        className="scroll-mt-20 border-t border-border/70 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="section-label">Pilota gratuito</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Iniziare richiede meno di un&apos;ora.
            </h2>
          </div>

          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {pilotSteps.map((item) => (
              <li
                key={item.step}
                className="surface-card flex flex-col rounded-xl p-6"
              >
                <span className="font-mono text-lg font-bold text-primary">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>

          <div id="domande" className="mx-auto mt-20 max-w-3xl scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
              Domande frequenti
            </h2>

            <div className="mt-6 divide-y divide-border/70 border-y border-border/70">
              {faqEntries.map((item) => (
                <details key={item.question} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-display text-xl font-semibold text-foreground marker:hidden sm:text-2xl">
                    <span>{item.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
