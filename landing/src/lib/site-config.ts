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
  title: "Skill Practice · I video della scuola, grado per grado",
  description:
    "Gli allievi di Kung Fu ritrovano sul telefono i video e le note del maestro, fino al grado che preparano. Pilota gratuito di 30 giorni per le scuole.",
  shareDescription:
    "Gli allievi della tua scuola di Kung Fu ritrovano sul telefono video e note del maestro, fino al loro grado.",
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
      "Il pilota è gratuito e non si rinnova a pagamento. Alla fine ci sentiamo per capire com’è andata. Se ti proporrò un servizio a pagamento, conoscerai prezzo e condizioni prima di decidere.",
  },
] as const;

const DEFAULT_WHATSAPP_MESSAGE =
  "Ciao, ho visto Skill Practice e vorrei vederlo in una demo di dieci minuti per la mia scuola di Kung Fu.";

export function buildWhatsAppHref(
  message: string = DEFAULT_WHATSAPP_MESSAGE,
): string | null {
  if (!siteConfig.whatsappNumber) return null;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoHref(): string | null {
  if (!siteConfig.contactEmail) return null;
  const subject = encodeURIComponent("Demo Skill Practice");
  const body = encodeURIComponent(
    "Buongiorno,\n\nvorrei vedere Skill Practice in una demo di dieci minuti per la mia scuola.",
  );
  return `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
}
