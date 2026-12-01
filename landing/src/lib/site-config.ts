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
    question: "Sostituisce il maestro o la lezione?",
    answer:
      "No. È pensata per i giorni tra una lezione e l'altra: aiuta l'allievo a ricordare le sequenze e a seguire le note della scuola, così arriva in palestra più preparato.",
  },
  {
    question: "È un gestionale per quote o presenze?",
    answer:
      "No. Si occupa solo di didattica e pratica tecnica, accanto agli strumenti di segreteria che usi già.",
  },
  {
    question: "Bisogna scaricarla da uno store?",
    answer:
      "No. Si apre dal browser, in italiano o in francese, e si aggiunge alla schermata Home di iPhone e Android in due tocchi; i promemoria di allenamento arrivano come notifiche.",
  },
  {
    question: "Cosa succede dopo i 30 giorni?",
    answer:
      "Decidi liberamente se proseguire o fermarti, senza alcun vincolo. Il pilota non ha costi.",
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
