const rows = [
  {
    today: "I video della scuola si perdono tra i messaggi del gruppo.",
    withApp: "Ogni video sta nella scheda della sua forma.",
  },
  {
    today: "Il programma è un PDF uguale per tutti.",
    withApp: "Ogni allievo apre i materiali fino al grado che prepara.",
  },
  {
    today: "A casa si ripassa a memoria.",
    withApp: "L’allievo rivede il video con la tua nota.",
  },
] as const;

const TODAY = "Oggi";
const WITH_APP = "Con Skill Practice";

export function CompareSection() {
  return (
    <section
      aria-labelledby="compare-title"
      className="page-section border-y border-border bg-card"
    >
      <div className="page-container max-w-[56rem]">
        <h2 id="compare-title" className="type-title text-center">
          Cosa cambia per i tuoi allievi.
        </h2>

        <div
          aria-hidden="true"
          className="label-font mt-[clamp(2.5rem,2rem+2vw,4rem)] hidden grid-cols-2 gap-10 border-b border-border pb-4 text-[length:var(--step-note)] md:grid"
        >
          <span className="text-muted-foreground">{TODAY}</span>
          <span className="text-primary">{WITH_APP}</span>
        </div>
        <ul className="mt-10 divide-y divide-border border-y border-border md:mt-0 md:border-t-0">
          {rows.map((row) => (
            <li key={row.today} className="grid gap-4 py-6 md:grid-cols-2 md:gap-10">
              <p className="type-body">
                <span className="label-font mb-1 block text-[length:var(--step-note)] text-muted-foreground md:sr-only">
                  {TODAY}
                </span>
                {row.today}
              </p>
              <p className="type-body text-foreground">
                <span className="label-font mb-1 block text-[length:var(--step-note)] text-primary md:sr-only">
                  {WITH_APP}
                </span>
                {row.withApp}
              </p>
            </li>
          ))}
        </ul>
        <p className="type-lead mt-8 text-center">
          Si parte dai PDF e dai link che usi già.
        </p>
      </div>
    </section>
  );
}
