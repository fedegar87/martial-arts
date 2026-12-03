import { NextResponse } from "next/server";
import { preferredLocale } from "@/i18n/locales";
import { getMessages } from "@/i18n/messages";
import { submitContact } from "@/lib/contact-delivery";

export async function POST(request: Request) {
  const { form } = await getMessages(preferredLocale(request.headers.get("accept-language")));
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: form.invalid }, { status: 400 });
  }
  const result = await submitContact(payload, form);
  if (result.kind === "error") {
    const { message, field, status } = result;
    return NextResponse.json({ error: message, field }, { status });
  }
  return NextResponse.json({ status: "sent" });
}
