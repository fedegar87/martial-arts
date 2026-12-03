"use server";

import { getMessages } from "@/i18n/messages";
import { isLocale } from "@/i18n/locales";
import { redirect } from "next/navigation";
import { submitContact } from "@/lib/contact-delivery";
import type { ContactResult } from "@/lib/contact-form";

export async function sendContactForm(
  _previous: ContactResult | null,
  formData: FormData,
): Promise<ContactResult> {
  const lang = formData.get("locale");
  const locale = isLocale(lang) ? lang : "it";
  const { form } = await getMessages(locale);
  const result = await submitContact(Object.fromEntries(formData), form);
  if (result.kind === "sent") redirect(`/${locale}/richiesta?esito=inviata`);
  return result;
}
