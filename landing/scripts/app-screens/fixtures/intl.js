import { createTranslator } from "next-intl";
import messages from "@/lib/i18n/it.json";

export const getLocale = async () => "it";
export const getMessages = async () => messages;
export const getTimeZone = async () => "Europe/Rome";
export const getNow = async () => new Date();

export async function getTranslations(options) {
  const namespace = typeof options === "string" ? options : options?.namespace;
  return createTranslator({ locale: "it", messages, namespace });
}
