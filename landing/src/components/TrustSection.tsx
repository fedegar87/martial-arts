import type { Messages } from "@/i18n/messages";


export function TrustSection({ messages }: { messages: Messages }) {
  const t = messages.trust;
  const principles = [
    { title: t.invite, text: t.inviteText },
    { title: t.teaching, text: t.teachingText },
    { title: t.materials, text: t.materialsText },
  ];
  return (
    <section
      aria-labelledby="trust-title"
      className="page-section"
    >
      <div className="page-container text-center">
        <h2
          id="trust-title"
          className="type-title mx-auto max-w-[20ch] lg:max-w-none"
        >{t.title}</h2>
        <p className="type-lead mx-auto mt-6 max-w-[34rem]">{t.intro}</p>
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
