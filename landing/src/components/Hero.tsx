import { ArrowRight } from "lucide-react";
import { HeroPhonePreview } from "./HeroPhonePreview";

export function Hero() {
  return (
    <section className="relative pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <p className="section-label anim-fade-up">
            Per scuole e maestri di Kung Fu tradizionale
          </p>

          <h1 className="anim-fade-up anim-delay-1 mt-4 font-display text-4xl font-semibold leading-[1.06] text-foreground sm:text-5xl lg:text-[3.85rem]">
            Il quaderno tecnico digitale della tua scuola.
          </h1>

          <p className="font-editorial anim-fade-up anim-delay-2 mt-5 max-w-xl text-xl leading-relaxed text-muted-foreground sm:text-[1.35rem]">
            Programmi per grado, video di riferimento della tua palestra e
            pratica quotidiana guidata. Sul telefono degli allievi, senza
            sostituire il maestro.
          </p>

          <div className="anim-fade-up anim-delay-2 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#contatti" className="btn-primary">
              <span>Provala nella tua scuola</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#funzionalita" className="btn-outline">
              <span>Esplora l&apos;app</span>
            </a>
          </div>

          <p className="anim-fade-up anim-delay-2 mt-6 text-sm text-muted-foreground">
            Accesso solo su invito &middot; Nessuno Store richiesto &middot;
            Pilota gratuito 30 giorni
          </p>
        </div>

        <div className="lg:col-span-5">
          <HeroPhonePreview />
        </div>
      </div>
    </section>
  );
}
