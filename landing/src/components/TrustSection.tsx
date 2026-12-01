const principles = [
  {
    title: "Solo su invito",
    text: "Nessuna iscrizione pubblica: decidi tu chi entra, con il grado già assegnato.",
  },
  {
    title: "Solo didattica",
    text: "Niente quote o presenze: resta accanto agli strumenti di segreteria che usi già.",
  },
  {
    title: "Contenuti della scuola",
    text: "Programma e video restano tuoi; quelli dei gradi futuri restano protetti.",
  },
] as const;

export function TrustSection() {
  return (
    <section
      aria-labelledby="trust-title"
      className="page-section border-y border-border bg-card"
    >
      <div className="page-container text-center">
        <h2
          id="trust-title"
          className="type-title mx-auto max-w-[20ch] lg:max-w-none"
        >
          Accanto al maestro, non al suo posto.
        </h2>
        <ul className="mt-[clamp(2.5rem,2rem+2vw,4rem)] grid gap-9 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-border">
          {principles.map((principle) => (
            <li key={principle.title} className="lg:px-8">
              <h3 className="type-heading text-foreground">
                {principle.title}
              </h3>
              <p className="type-body mx-auto mt-2.5 max-w-[22rem]">
                {principle.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
