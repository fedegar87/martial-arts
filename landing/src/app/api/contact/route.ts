import { NextResponse } from "next/server";
import {
  getContactDelivery,
  hasDirectContactChannel,
} from "@/lib/contact-delivery";
import { isValidEmail } from "@/lib/site-config";

type ContactPayload = {
  name?: unknown;
  school?: unknown;
  contact?: unknown;
  website?: unknown;
};

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ").slice(0, maxLength);
}

function isValidPhone(value: string): boolean {
  if (!/^[+\d\s().-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

function failure(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

function recoveryHint(): string {
  return hasDirectContactChannel()
    ? "Scrivimi su WhatsApp o via email con i pulsanti qui sopra."
    : "Riprova tra qualche minuto.";
}

export async function POST(request: Request) {
  const delivery = getContactDelivery();
  if (!delivery) {
    return failure(`Il modulo non è attivo. ${recoveryHint()}`, 503);
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return failure("Richiesta non valida. Ricarica la pagina e riprova.", 400);
  }

  // Honeypot: i bot compilano anche il campo nascosto.
  if (typeof payload.website === "string" && payload.website.trim()) {
    return NextResponse.json({ status: "sent" });
  }

  const name = cleanString(payload.name, 100);
  const school = cleanString(payload.school, 140);
  const contact = cleanString(payload.contact, 160);

  if (name.length < 2) {
    return failure("Scrivi il tuo nome.", 400);
  }
  if (school.length < 2) {
    return failure("Scrivi il nome della scuola e la città.", 400);
  }

  const contactIsEmail = isValidEmail(contact);
  if (!contactIsEmail && !isValidPhone(contact)) {
    return failure(
      "Scrivi un'email valida oppure un numero di telefono o WhatsApp.",
      400,
    );
  }

  const text = [
    "Nuova richiesta di pilota — Skill Practice",
    "",
    `Nome: ${name}`,
    `Scuola e città: ${school}`,
    `${contactIsEmail ? "Email" : "Telefono / WhatsApp"}: ${contact}`,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${delivery.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: delivery.from,
        to: [delivery.to],
        ...(contactIsEmail ? { reply_to: contact } : {}),
        subject: `[Skill Practice] Richiesta di pilota — ${school}`,
        text,
      }),
    });
    if (!response.ok) {
      return failure(`L'invio non è riuscito. ${recoveryHint()}`, 502);
    }
  } catch {
    return failure(`L'invio non è riuscito. ${recoveryHint()}`, 502);
  }

  return NextResponse.json({ status: "sent" });
}
