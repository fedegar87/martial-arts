import { getContactDelivery, getDirectContacts, isValidEmail } from "./contact-config";
import { contactFields, type ContactField, type ContactResult, type ContactValues } from "./contact-form";

function recoveryHint() {
  const { whatsappNumber, contactEmail } = getDirectContacts();
  if (whatsappNumber && contactEmail) return "Puoi riprovare o scrivermi su WhatsApp o via email.";
  if (whatsappNumber) return "Puoi riprovare o scrivermi su WhatsApp.";
  if (contactEmail) return "Puoi riprovare o scrivermi via email.";
  return "Riprova tra qualche minuto.";
}

export async function submitContact(payload: unknown): Promise<ContactResult> {
  const data = typeof payload === "object" && payload !== null
    ? payload as Record<string, unknown>
    : {};
  const values: ContactValues = { name: "", school: "", contact: "" };
  for (const { name, maxLength } of contactFields) {
    const raw = data[name];
    if (typeof raw === "string") values[name] = raw.trim().slice(0, maxLength);
  }
  function failure(message: string, status: number, field?: ContactField): ContactResult {
    return { kind: "error", message, status, field, values };
  }

  const delivery = getContactDelivery();
  if (!delivery) return failure(`Il modulo non è attivo. ${recoveryHint()}`, 503);
  if ("website" in data && typeof data.website === "string" && data.website.trim()) {
    return { kind: "sent" };
  }
  if (values.name.length < 2) return failure("Scrivi il tuo nome.", 400, "name");
  if (values.school.length < 2) return failure("Scrivi il nome della scuola e la città.", 400, "school");

  const { name, school, contact } = values;
  const contactIsEmail = isValidEmail(contact);
  const digits = contact.replace(/\D/g, "");
  const contactIsPhone = /^[+\d\s().-]+$/.test(contact) && /^\d{7,15}$/.test(digits);
  if (!contactIsEmail && !contactIsPhone) {
    return failure("Scrivi un’email valida o un numero di telefono.", 400, "contact");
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
        subject: `[Skill Practice] Richiesta di pilota — ${school.replace(/\s+/g, " ")}`,
        text,
      }),
    });
    if (response.ok) return { kind: "sent" };
  } catch {
    // Anche un errore di rete deve lasciare la richiesta modificabile.
  }
  return failure(`Invio non riuscito. ${recoveryHint()}`, 502);
}
