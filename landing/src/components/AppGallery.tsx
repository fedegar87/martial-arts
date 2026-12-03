import type { Messages } from "@/i18n/messages";
import type { Locale } from "@/i18n/locales";
import { DeviceFrame } from "./DeviceFrame";

export function AppGallery({ messages, locale }: { messages: Messages; locale: Locale }) {
  const g = messages.gallery;
  const screens = [
    { id: "library", title: g.libraryTitle, text: g.libraryText, alt: g.libraryAlt, note: g.note },
    { id: "skill", title: g.skillTitle, text: g.skillText, alt: g.skillAlt },
    { id: "progress", title: g.progressTitle, text: g.progressText, alt: g.progressAlt },
  ];
  return (
    <section
      id="app"
      aria-labelledby="app-title"
      className="page-section scroll-mt-16"
    >
      <div className="page-container text-center">
        <h2
          id="app-title"
          className="type-title mx-auto max-w-[22ch] lg:max-w-none"
        >{g.title}</h2>

        {locale !== "it" && locale !== "fr" && <p className="type-note mt-4">{g.preview}</p>}
        <ul className="mt-[clamp(2.5rem,2rem+2vw,4rem)] grid gap-16 lg:grid-cols-3 lg:items-start lg:gap-12">
          {screens.map((screen) => (
            <li key={screen.id}>
              <h3 className="type-heading text-foreground">{screen.title}</h3>
              <p className="type-body mx-auto mt-2.5 max-w-[24rem]">
                {screen.text}
              </p>
              {screen.note && (
                <p className="type-note mx-auto mt-3 max-w-[24rem]">
                  {screen.note}
                </p>
              )}
              <DeviceFrame
                src={`/screens/${locale}/${screen.id}.png`}
                alt={screen.alt}
                sizes="(min-width: 1024px) 300px, min(80vw, 22rem)"
                className="mx-auto mt-7 w-[min(80vw,22rem)] lg:w-full lg:max-w-[18.75rem]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
