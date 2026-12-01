import { getDirectContacts } from "./contact-config";

export { isValidEmail } from "./contact-config";

function normalizeUrl(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const withProtocol =
    trimmed.startsWith("http://") || trimmed.startsWith("https://")
      ? trimmed
      : `https://${trimmed}`;
  try {
    return new URL(withProtocol).toString().replace(/\/$/, "");
  } catch {
    return undefined;
  }
}

const resolvedSiteUrl =
  normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
  normalizeUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  normalizeUrl(process.env.VERCEL_URL) ??
  "http://localhost:3000";

// Titolo ≤ 60 e descrizione ≤ 155 caratteri: oltre, Google li tronca.
export const siteConfig = {
  name: "Skill Practice",
  title: "Skill Practice · Quaderno tecnico per scuole di Kung Fu",
  description:
    "Programma per grado, video della scuola e pratica guidata sul telefono degli allievi. Pilota gratuito di 30 giorni per scuole di Kung Fu tradizionale.",
  shareDescription:
    "Programma per grado, video della scuola e pratica di ogni giorno, sul telefono degli allievi.",
  siteUrl: resolvedSiteUrl,
  locale: "it_IT",
  lang: "it",
  ...getDirectContacts(),
  founderName: process.env.NEXT_PUBLIC_FOUNDER_NAME?.trim() ?? "",
} as const;

export type FaqEntry = {
  question: string;
  answer: string;
};

export const faqEntries: readonly FaqEntry[] = [
  {
    question: "I video della scuola restano riservati?",
    answer:
      "Nell’app l’accesso segue il grado assegnato. Se usi un video YouTube non in elenco, chi riceve il suo link può guardarlo anche fuori dall’app. Per il pilota scegli tu quali video condividere.",
  },
  {
    question: "Come si usa sul telefono?",
    answer:
      "Si apre dal browser, in italiano o in francese. Chi vuole i promemoria di allenamento può attivare le notifiche. Su iPhone occorre prima aggiungere l’app alla schermata Home e riaprirla da lì.",
  },
  {
    question: "Cosa succede dopo i 30 giorni?",
    answer:
      "Ci sentiamo per capire com’è andata con gli allievi. Decidi tu se proseguire o fermarti, senza alcun impegno.",
  },
] as const;

const DEFAULT_WHATSAPP_MESSAGE =
  "Ciao, ho visto Skill Practice e vorrei sapere di più sul pilota per la mia scuola di Kung Fu.";

export function buildWhatsAppHref(
  message: string = DEFAULT_WHATSAPP_MESSAGE,
): string | null {
  if (!siteConfig.whatsappNumber) return null;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoHref(): string | null {
  if (!siteConfig.contactEmail) return null;
  const subject = encodeURIComponent("Pilota Skill Practice");
  const body = encodeURIComponent(
    "Buongiorno,\n\nvorrei vedere Skill Practice e capire come funziona il pilota per la mia scuola.",
  );
  return `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
}
