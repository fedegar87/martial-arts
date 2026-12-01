import { DeviceFrame } from "./DeviceFrame";

const screens = [
  {
    src: "/screens/skill.png",
    title: "I due ruoli della tecnica",
    text: "L’allievo sceglie il proprio ruolo, apre il video e ritrova la nota del maestro.",
    alt: "Tan Tao Tui Pang Fa. È selezionato «Ruolo sciabola», accanto a «Ruolo bastone». Sotto il pulsante di riproduzione compare la nota del maestro.",
  },
  {
    src: "/screens/library.png",
    title: "Il programma, grado per grado",
    text: "L’allievo apre le tecniche fino al grado in preparazione. Dei gradi successivi vede solo i titoli.",
    alt: "Scuola Chang. Nel programma di T’ai Chi il 5° e il 4° Chi sono disponibili. Un lucchetto indica il 3° Chi.",
  },
  {
    src: "/screens/progress.png",
    title: "I giorni di pratica",
    text: "Il calendario mostra quando l’allievo si è allenato negli ultimi novanta giorni.",
    alt: "Progresso. Sei sessioni su sette completate nel ciclo, 46 giorni di pratica in totale e 40 segnati nel calendario degli ultimi 90 giorni.",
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
          Quello che l’allievo trova sul telefono.
        </h2>
      </div>

      <div className="mx-auto mt-[clamp(2.5rem,2rem+2vw,4rem)] max-w-[var(--page-max)]">
        <div
          className="screen-strip"
          role="region"
          aria-label="Tre schermate dell’app"
          tabIndex={0}
        >
          {screens.map((screen) => (
            <figure key={screen.src} className="text-center">
              <DeviceFrame
                src={screen.src}
                alt={screen.alt}
                sizes="(min-width: 429px) 284px, 66.4vw"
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
