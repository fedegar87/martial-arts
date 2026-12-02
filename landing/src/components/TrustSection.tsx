const principles = [
  {
    title: "Solo su invito",
    text: "Scegli quali allievi invitare e con quale grado farli iniziare.",
  },
  {
    title: "Solo didattica",
    text: "Gli allievi seguono le tue indicazioni anche a casa. Per quote e presenze continui a usare gli strumenti della segreteria.",
  },
  {
    title: "Materiali per grado",
    text: "Nell’app ogni allievo apre video e note fino al grado che sta preparando. Dei gradi successivi vede solo l’indice.",
  },
] as const;

export function TrustSection() {
  return (
    <section
      aria-labelledby="trust-title"
      className="page-section"
    >
      <div className="page-container text-center">
        <h2
          id="trust-title"
          className="type-title mx-auto max-w-[20ch] lg:max-w-none"
        >
          Sei tu a guidare la pratica.
        </h2>
        <p className="type-lead mx-auto mt-6 max-w-[34rem]">
          L’app non sostituisce la lezione: serve agli allievi per ripassare
          quello che hai insegnato.
        </p>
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
