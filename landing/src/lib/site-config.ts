const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value);
}

function normalizeEmail(raw: string | undefined): string {
  const email = raw?.trim() ?? "";
  return isValidEmail(email) && !email.endsWith("tuodominio.it") ? email : "";
}

// E.164: al massimo 15 cifre, prefisso internazionale incluso.
function normalizeWhatsAppNumber(raw: string | undefined): string {
  const digits = (raw ?? "").replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 ? digits : "";
}

const resolvedSiteUrl =
  normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
  normalizeUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  normalizeUrl(process.env.VERCEL_URL) ??
  "http://localhost:3000";

export const siteConfig = {
  name: "Skill Practice",
  tagline: "Il quaderno tecnico digitale della tua scuola di Kung Fu",
  description:
    "PWA per la pratica guidata del Kung Fu tradizionale e della Scuola Chang. Programmi per grado, video di riferimento della scuola e sessioni giornaliere sul telefono, senza sostituire il maestro.",
  shortDescription:
    "Programmi per grado, video della tua scuola e pratica quotidiana guidata per scuole e maestri di Kung Fu tradizionale.",
  siteUrl: resolvedSiteUrl,
  locale: "it_IT",
  lang: "it",
  contactEmail: normalizeEmail(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  whatsappNumber: normalizeWhatsAppNumber(
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  ),
  founderName: process.env.NEXT_PUBLIC_FOUNDER_NAME?.trim() ?? "",
  keywords: [
    "app pratica kung fu",
    "quaderno tecnico digitale arti marziali",
    "kung fu tradizionale scuola chang",
    "preparazione esami kung fu",
    "piattaforma didattica scuole arti marziali",
    "app forme shaolin tai chi",
    "programma tecnico gradi kung fu",
  ],
} as const;

export type FaqEntry = {
  question: string;
  answer: string;
};

export const faqEntries: readonly FaqEntry[] = [
  {
    question: "Sostituisce il maestro o la lezione in palestra?",
    answer:
      "No. Nasce per i giorni tra una lezione e l'altra: aiuta l'allievo a ricordare le sequenze, seguire le note della propria scuola e arrivare in palestra più preparato.",
  },
  {
    question: "È un gestionale per quote, iscrizioni o presenze?",
    answer:
      "No. Skill Practice si occupa esclusivamente della didattica e della pratica tecnica, restando leggera e complementare a qualsiasi strumento di segreteria già in uso.",
  },
  {
    question: "Come funziona il pilota e cosa succede dopo i 30 giorni?",
    answer:
      "Bastano il programma di uno o due gradi e i link ai tuoi video di riferimento: prepariamo noi l'ambiente di prova per 5-15 allievi. Al termine dei 30 giorni decidi liberamente se proseguire o fermarti, senza alcun vincolo.",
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
    "Buongiorno,\n\nvorrei vedere Skill Practice e capire come funziona il pilota per la mia scuola.\n\nScuola e città:\nNumero indicativo di allievi:\n",
  );
  return `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
}
