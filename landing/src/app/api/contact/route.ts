import { NextResponse } from "next/server";

type ContactPayload = {
  name?: unknown;
  school?: unknown;
  contact?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
  website?: unknown;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ").slice(0, maxLength);
}

function cleanMessage(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function isValidPhone(value: string): boolean {
  const digits = value.replace(/[^\d]/g, "");
  return digits.length >= 7 && digits.length <= 16;
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Richiesta non valida. Riprova." },
      { status: 400 },
    );
  }

  // Honeypot anti-spam: risponde 200 silenziosamente ai bot.
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return NextResponse.json({ status: "sent" }, { status: 200 });
  }

  const name = cleanString(payload.name, 100);
  const school = cleanString(payload.school, 140);
  const rawContact =
    cleanString(payload.contact, 160) ||
    cleanString(payload.email, 160) ||
    cleanString(payload.phone, 40);
  const message = cleanMessage(payload.message, 1000);

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Inserisci il tuo nome." },
      { status: 400 },
    );
  }

  if (school.length < 2) {
    return NextResponse.json(
      { error: "Inserisci il nome della scuola o palestra." },
      { status: 400 },
    );
  }

  const isEmail = EMAIL_REGEX.test(rawContact);
  const isPhone = !isEmail && isValidPhone(rawContact);

  if (!isEmail && !isPhone) {
    return NextResponse.json(
      { error: "Inserisci un'email valida o un numero WhatsApp / telefono." },
      { status: 400 },
    );
  }

  const formattedBody = [
    "Nuova richiesta pilota — Skill Practice",
    "",
    `Nome: ${name}`,
    `Scuola / Città: ${school}`,
    `${isEmail ? "Email" : "Telefono / WhatsApp"}: ${rawContact}`,
    message ? `\nNota:\n${message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactTo =
    process.env.CONTACT_TO_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  const contactFrom =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Skill Practice <onboarding@resend.dev>";

  if (resendApiKey && contactTo && !contactTo.includes("tuodominio.it")) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: contactFrom,
          to: [contactTo],
          ...(isEmail ? { reply_to: rawContact } : {}),
          subject: `[Skill Practice] Richiesta pilota — ${school}`,
          text: formattedBody,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            status: "fallback",
            summaryText: formattedBody,
            notice:
              "Servizio email temporaneamente non disponibile: invia la richiesta già pronta con un clic qui sotto.",
          },
          { status: 200 },
        );
      }

      return NextResponse.json({ status: "sent" }, { status: 200 });
    } catch {
      return NextResponse.json(
        {
          status: "fallback",
          summaryText: formattedBody,
          notice:
            "Invio diretto non riuscito: invia la richiesta già pronta con un clic qui sotto.",
        },
        { status: 200 },
      );
    }
  }

  return NextResponse.json(
    {
      status: "fallback",
      summaryText: formattedBody,
    },
    { status: 200 },
  );
}
