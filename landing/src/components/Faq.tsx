import type { Messages } from "@/i18n/messages";
import { ChevronDown } from "lucide-react";
import { faqEntries } from "@/i18n/messages";

export function Faq({ messages }: { messages: Messages }) {
  return (
    <section
      id="domande"
      aria-labelledby="faq-title"
      className="scroll-mt-16 pb-[var(--section-y)]"
    >
      <div className="page-container max-w-[48rem]">
        <h2 id="faq-title" className="type-title text-center">{messages.faq.title}</h2>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {faqEntries(messages.faq).map((item) => (
            <details key={item.question} className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left">
                <span className="type-heading text-foreground">
                  {item.question}
                </span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="type-body pb-6 pr-10">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
