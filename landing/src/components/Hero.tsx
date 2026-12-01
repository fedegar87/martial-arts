import { DeviceFrame } from "./DeviceFrame";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="page-container pt-[clamp(3rem,2rem+4vw,6rem)] text-center"
    >
      <div className="motion-rise mx-auto max-w-[50rem]">
        <h1 id="hero-title" className="type-display text-foreground">
          Il quaderno tecnico digitale della tua scuola.
        </h1>
        <p className="type-lead mx-auto mt-6 max-w-[38rem]">
          Programma per grado, video della scuola e pratica di ogni giorno, sul
          telefono degli allievi di Kung Fu tradizionale.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
          <a href="#contatti" className="btn btn-gold w-full sm:w-auto">
            Richiedi il pilota gratuito
          </a>
          <a
            href="#app"
            className="text-link type-note hidden text-foreground sm:inline"
          >
            Guarda le schermate
          </a>
        </div>
        <p className="type-note mt-6">
          Pilota di 30 giorni senza costi · Accesso solo su invito · Si
          installa dal browser
        </p>
      </div>

      <DeviceFrame
        src="/screens/today.png"
        alt="Schermata Allenamento di Skill Practice: la forma del giorno in Focus con la nota del maestro e il contatore delle ripetizioni, due su tre."
        sizes="(min-width: 640px) 400px, 72vw"
        priority
        peek
        className="motion-rise-late mx-auto mt-[clamp(2.5rem,2rem+2vw,4rem)] w-[min(72vw,25rem)]"
      />
    </section>
  );
}
