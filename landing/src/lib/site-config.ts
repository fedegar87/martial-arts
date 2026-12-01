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

function normalizePhoneDigits(raw: string | undefined): string {
  if (!raw) return "";
  return raw.replace(/[^\d]/g, "");
}

const resolvedSiteUrl =
  normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
  normalizeUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  normalizeUrl(process.env.VERCEL_URL) ??
  "http://localhost:3000";

const rawContactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "";
const contactEmail =
  rawContactEmail && !rawContactEmail.includes("tuodominio.it")
    ? rawContactEmail
    : "";

const whatsappNumber = normalizePhoneDigits(
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
);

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
  contactEmail,
  whatsappNumber,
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

export function buildWhatsAppHref(customMessage?: string): string {
  const defaultMessage =
    customMessage ??
    "Ciao, ho visto Skill Practice e vorrei informazioni per provare un pilota con la mia scuola di Kung Fu.";
  const encoded = encodeURIComponent(defaultMessage);
  if (siteConfig.whatsappNumber) {
    return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
  }
  return `https://api.whatsapp.com/send?text=${encoded}`;
}

export function buildMailtoHref(params?: {
  subject?: string;
  body?: string;
}): string {
  const subject = encodeURIComponent(
    params?.subject ?? "Richiesta pilota Skill Practice",
  );
  const body = encodeURIComponent(
    params?.body ??
      "Buongiorno,\n\nvorrei ricevere informazioni per una dimostrazione o un pilota gratuito di Skill Practice per la nostra scuola.\n\nScuola / Palestra:\nCittà:\nNumero indicativo di allievi:",
  );
  return `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
}
