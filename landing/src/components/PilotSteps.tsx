import { siteConfig } from "@/lib/site-config";

const steps = [
  {
    numeral: "I",
    title: "Tu mi mandi il programma",
    text: "Uno o due gradi, anche in PDF, con i link ai video che usate già.",
  },
  {
    numeral: "II",
    title: "Io preparo la scuola",
    text: "Carico gradi e video e preparo gli inviti per i tuoi allievi.",
  },
  {
    numeral: "III",
    title: "La provate per 30 giorni",
    text: "Da 5 a 15 allievi maggiorenni aprono l’invito sul telefono e usano i tuoi materiali tra una lezione e l’altra.",
  },
] as const;

export function PilotSteps() {
  return (
    <section
      id="pilota"
      aria-labelledby="pilot-title"
      className="page-section scroll-mt-16 border-y border-border bg-card"
    >
      <div className="page-container text-center">
        <h2 id="pilot-title" className="type-title">
          Si parte in tre passi.
        </h2>
        <p className="type-lead mx-auto mt-6 max-w-[34rem]">
          Ho sviluppato Skill Practice per allenarmi nella Scuola Chang. È un
          progetto personale: ti rispondo io.
        </p>
        {siteConfig.founderName && (
          <p className="type-note mt-3 text-foreground">
            {siteConfig.founderName}
          </p>
        )}
        <ol className="mt-[clamp(2.5rem,2rem+2vw,4rem)] grid gap-9 lg:grid-cols-3 lg:gap-10">
          {steps.map((step) => (
            <li key={step.numeral}>
              <h3 className="type-heading text-foreground">
                <span
                  aria-hidden="true"
                  className="mr-2 text-primary lg:mb-3 lg:mr-0 lg:block lg:text-[length:var(--step-title)] lg:leading-none"
                >
                  {step.numeral}
                </span>
                {step.title}
              </h3>
              <p className="type-body mx-auto mt-2.5 max-w-[20rem]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
