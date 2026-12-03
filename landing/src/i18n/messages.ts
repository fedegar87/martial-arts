import type italian from "./messages/it.json";
import type { Locale } from "./locales";

export type Messages = typeof italian;
const dictionaries = {
  it: () => import("./messages/it.json"),
  fr: () => import("./messages/fr.json"),
  de: () => import("./messages/de.json"),
  en: () => import("./messages/en.json"),
  es: () => import("./messages/es.json"),
};

export async function getMessages(locale: Locale): Promise<Messages> {
  return (await dictionaries[locale]()).default;
}

export function faqEntries(faq: Messages["faq"]) {
  return [
    { question: faq.private, answer: faq.privateAnswer },
    { question: faq.phone, answer: faq.phoneAnswer },
    { question: faq.after, answer: faq.afterAnswer },
  ];
}
