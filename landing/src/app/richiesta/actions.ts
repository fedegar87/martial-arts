"use server";

import { redirect } from "next/navigation";
import { submitContact } from "@/lib/contact-delivery";
import type { ContactResult } from "@/lib/contact-form";

export async function sendContactForm(
  _previous: ContactResult | null,
  formData: FormData,
): Promise<ContactResult> {
  const result = await submitContact(Object.fromEntries(formData));
  if (result.kind === "sent") redirect("/richiesta?esito=inviata");
  return result;
}
