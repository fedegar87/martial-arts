import { createTranslator } from "next-intl";
import { failOnMissingMessage, locale, messages } from "./locale.js";

export const getLocale = async () => locale;
export const getMessages = async () => messages;
export const getTimeZone = async () => "Europe/Rome";
export const getNow = async () => new Date();

export async function getTranslations(options) {
  const namespace = typeof options === "string" ? options : options?.namespace;
  return createTranslator({ locale, messages, namespace, onError: failOnMissingMessage });
}
