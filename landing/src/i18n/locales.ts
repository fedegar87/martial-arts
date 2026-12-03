export const languageNames = {
  it: "Italiano",
  fr: "Français",
  de: "Deutsch",
  en: "English",
  es: "Español",
} as const;

export type Locale = keyof typeof languageNames;
export const locales = Object.keys(languageNames) as Locale[];
export const localeCookie = "landing_lang";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && Object.hasOwn(languageNames, value);
}

export function preferredLocale(header: string | null, saved?: string): Locale {
  if (isLocale(saved)) return saved;
  const choices = (header ?? "").split(",").map((entry) => {
    const [range, weight] = entry.trim().toLowerCase().split(/\s*;\s*q\s*=\s*/);
    return { lang: range.split("-")[0], weight: weight === undefined ? 1 : Number(weight) };
  });
  choices.sort((a, b) => b.weight - a.weight);
  for (const { lang, weight } of choices) {
    if (weight > 0 && weight <= 1 && isLocale(lang)) return lang;
  }
  return "it";
}
