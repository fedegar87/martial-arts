import { DeviceFrame } from "./DeviceFrame";

const screens = [
  {
    src: "/screens/skill.png",
    title: "Il video giusto, al ritmo giusto",
    text: "Due ruoli per i lavori in coppia, rallentatore a 0,5× e 0,75× e la nota del maestro sotto il video.",
    alt: "Scheda della tecnica Tan Tao Tui Pang Fa: selettore tra ruolo sciabola e ruolo bastone, video e nota del maestro.",
  },
  {
    src: "/screens/library.png",
    title: "Il programma, grado per grado",
    text: "Shaolin e T'ai Chi divisi per grado. Ogni allievo vede fino al prossimo esame; i gradi successivi restano bloccati.",
    alt: "Programma della Scuola Chang per grado: tecniche del 6° e 5° Chi disponibili, 4° e 3° Chi bloccati fino al passaggio di grado.",
  },
  {
    src: "/screens/progress.png",
    title: "La costanza, a colpo d'occhio",
    text: "Sessioni del ciclo, giorni di pratica e calendario degli ultimi novanta giorni, con promemoria sul telefono.",
    alt: "Schermata Progresso: sei sessioni completate su sette, 46 giorni di pratica e calendario degli ultimi 90 giorni.",
  },
] as const;

export function AppGallery() {
  return (
    <section
      id="app"
      aria-labelledby="app-title"
      className="page-section scroll-mt-16"
    >
      <div className="page-container text-center">
        <h2
          id="app-title"
          className="type-title mx-auto max-w-[22ch] lg:max-w-none"
        >
          Quello che l&apos;allievo trova sul telefono.
        </h2>
      </div>

      <div className="mx-auto mt-[clamp(2.5rem,2rem+2vw,4rem)] max-w-[var(--page-max)]">
        <div
          className="screen-strip"
          role="region"
          aria-label="Schermate dell'app: scorri per vederle tutte"
          tabIndex={0}
        >
          {screens.map((screen) => (
            <figure key={screen.src} className="text-center">
              <DeviceFrame
                src={screen.src}
                alt={screen.alt}
                sizes="(min-width: 1024px) 300px, 78vw"
                className="mx-auto w-full max-w-[18.75rem]"
              />
              <figcaption className="mt-7">
                <h3 className="type-heading text-foreground">{screen.title}</h3>
                <p className="type-body mx-auto mt-2.5 max-w-[24rem]">
                  {screen.text}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
