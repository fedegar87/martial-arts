import { DeviceFrame } from "./DeviceFrame";

const screens = [
  {
    src: "/screens/library.png",
    title: "Il programma, grado per grado",
    text: "L’allievo apre le tecniche fino al grado in preparazione. Dei gradi successivi vede solo i titoli.",
    note: "I video restano su YouTube non in elenco: chi riceve il link può vederli anche fuori dall’app. Scegli tu quali condividere.",
    alt: "Scuola Chang. Nel programma di T’ai Chi il 5° e il 4° Chi sono disponibili. Un lucchetto indica il 3° Chi.",
  },
  {
    src: "/screens/skill.png",
    title: "La scheda della forma",
    text: "L’allievo sceglie il proprio ruolo, apre il video e ritrova la tua nota.",
    alt: "Tan Tao Tui Pang Fa. È selezionato «Ruolo sciabola», accanto a «Ruolo bastone». Sotto il pulsante di riproduzione compare la nota del maestro.",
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
          Cosa trova un tuo allievo sul telefono.
        </h2>

        <ul className="mt-[clamp(2.5rem,2rem+2vw,4rem)] grid gap-16 lg:grid-cols-3 lg:items-start lg:gap-12">
          {screens.map((screen) => (
            <li key={screen.src}>
              <h3 className="type-heading text-foreground">{screen.title}</h3>
              <p className="type-body mx-auto mt-2.5 max-w-[24rem]">
                {screen.text}
              </p>
              {"note" in screen && (
                <p className="type-note mx-auto mt-3 max-w-[24rem]">
                  {screen.note}
                </p>
              )}
              <DeviceFrame
                src={screen.src}
                alt={screen.alt}
                sizes="(min-width: 1024px) 300px, min(80vw, 22rem)"
                className="mx-auto mt-7 w-[min(80vw,22rem)] lg:w-full lg:max-w-[18.75rem]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
