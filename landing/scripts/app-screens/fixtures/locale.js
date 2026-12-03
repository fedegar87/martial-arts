import italian from "@/lib/i18n/it.json";
import french from "@/lib/i18n/fr.json";
import english from "./messages/en.json";
import german from "./messages/de.json";
import spanish from "./messages/es.json";
import content from "./content.json";

export const locale = document.documentElement.lang;
export const messages = { it: italian, fr: french, en: english, de: german, es: spanish }[locale];
export const copy = content[locale];

export function failOnMissingMessage(error) {
  throw error;
}
