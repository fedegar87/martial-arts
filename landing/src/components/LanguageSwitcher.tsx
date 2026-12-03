"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import { useEffect, useRef } from "react";
import { languageNames, locales, type Locale } from "@/i18n/locales";

type Props = { locale: Locale; label: string; path: string };

export function LanguageSwitcher({ locale, label, path }: Props) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && menu.current && !menu.current.contains(event.target)) menu.current.open = false;
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  return (
    <details ref={menu} className="relative" onKeyDown={(event) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    }} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
    }}>
      <summary aria-label={`${label} · ${languageNames[locale]}`} className="type-note flex min-h-11 cursor-pointer list-none items-center gap-1 rounded px-1 hover:text-foreground">
        <Globe size={16} aria-hidden="true" />
        <span className="uppercase">{locale}</span>
        <ChevronDown size={12} aria-hidden="true" />
      </summary>
      <ul className="absolute right-0 top-full z-40 w-40 rounded-lg border border-border bg-popover p-1 shadow-xl">
        {locales.map(lang => (
          <li key={lang}>
            <a lang={lang} hrefLang={lang} aria-current={lang === locale ? "true" : undefined}
              href={`/language?locale=${lang}&path=${encodeURIComponent(path)}`}
              onClick={(event) => {
                const url = new URL(event.currentTarget.href);
                url.searchParams.set("path", window.location.pathname.slice(locale.length + 1) + window.location.search + window.location.hash);
                event.currentTarget.href = url.href;
              }}
              className="type-note flex min-h-11 items-center justify-between rounded px-3 text-foreground hover:bg-secondary aria-current:text-primary">
              {languageNames[lang]}{lang === locale && <Check size={15} aria-hidden="true" />}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
