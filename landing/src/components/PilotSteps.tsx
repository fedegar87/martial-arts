import type { Messages } from "@/i18n/messages";
import { siteConfig } from "@/lib/site-config";

export function PilotSteps({ messages }: { messages: Messages }) {
  const p = messages.pilot;
  const steps = [
    { numeral: "I", title: p.send, text: p.sendText },
    { numeral: "II", title: p.setup, text: p.setupText },
    { numeral: "III", title: p.trial, text: p.trialText },
  ];
  return (
    <section
      id="pilota"
      aria-labelledby="pilot-title"
      className="page-section scroll-mt-16 border-y border-border bg-card"
    >
      <div className="page-container text-center">
        <h2 id="pilot-title" className="type-title">{p.title}</h2>
        <p className="type-lead mx-auto mt-6 max-w-[34rem]">{p.intro}</p>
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
