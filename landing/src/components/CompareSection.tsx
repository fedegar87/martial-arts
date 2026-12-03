import type { Messages } from "@/i18n/messages";


export function CompareSection({ messages }: { messages: Messages }) {
  const c = messages.compare;
  const rows = [
    { today: c.chat, withApp: c.video },
    { today: c.pdf, withApp: c.grade },
    { today: c.memory, withApp: c.review },
  ];
  return (
    <section
      aria-labelledby="compare-title"
      className="page-section border-y border-border bg-card"
    >
      <div className="page-container max-w-[56rem]">
        <h2 id="compare-title" className="type-title text-center">{c.title}</h2>

        <div
          aria-hidden="true"
          className="label-font mt-[clamp(2.5rem,2rem+2vw,4rem)] hidden grid-cols-2 gap-10 border-b border-border pb-4 text-[length:var(--step-note)] md:grid"
        >
          <span className="text-muted-foreground">{c.today}</span>
          <span className="text-primary">{c.withApp}</span>
        </div>
        <ul className="mt-10 divide-y divide-border border-y border-border md:mt-0 md:border-t-0">
          {rows.map((row) => (
            <li key={row.today} className="grid gap-4 py-6 md:grid-cols-2 md:gap-10">
              <p className="type-body">
                <span className="label-font mb-1 block text-[length:var(--step-note)] text-muted-foreground md:sr-only">
                  {c.today}
                </span>
                {row.today}
              </p>
              <p className="type-body text-foreground">
                <span className="label-font mb-1 block text-[length:var(--step-note)] text-primary md:sr-only">
                  {c.withApp}
                </span>
                {row.withApp}
              </p>
            </li>
          ))}
        </ul>
        <p className="type-lead mt-8 text-center">{c.end}</p>
      </div>
    </section>
  );
}
