const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

export function isValidEmail(value: string) {
  return emailPattern.test(value);
}

function configuredEmail(value = "") {
  const email = value.trim();
  return isValidEmail(email) && !/@(?:[^@]+\.)?tuodominio\.it$/i.test(email)
    ? email
    : "";
}

export function getDirectContacts() {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "";
  const digits = raw.replace(/\D/g, "");
  // Il "+" obbligatorio esclude un cellulare scritto senza prefisso: wa.me lo
  // leggerebbe come numero estero e il pulsante principale non funzionerebbe.
  const whatsappNumber =
    /^\+[\d\s().-]+$/.test(raw) && /^[1-9]\d{7,14}$/.test(digits) ? digits : "";
  return {
    whatsappNumber,
    contactEmail: configuredEmail(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  };
}

export function getContactDelivery() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = configuredEmail(
    process.env.CONTACT_TO_EMAIL?.trim() || process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  );
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Skill Practice <onboarding@resend.dev>";
  const sender = from.match(/^[^<>\r\n]+<([^<>]+)>$/)?.[1] ?? from;
  return apiKey && to && configuredEmail(sender) ? { apiKey, to, from } : null;
}
