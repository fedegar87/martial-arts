export type LogoSurface = "transparent" | "light-badge" | "dark-badge";
export type LogoShape = "emblem" | "wordmark";

// Configurazione brand/istanza centralizzata.
// Tutte le superfici (metadata, manifest, landing, login, header, hub, export,
// pagine legali, nav, push) leggono da qui.
export const brand = {
  appName: "FESK Practice",
  shortName: "FESK",
  description: "Pratica guidata del Kung Fu tradizionale FESK",
  federationName: 'FESK - Federazione Europea Scuola Kung Fu "Fong Ttai"',
  supportEmail: "info@feskfongttai.it",
  // Etichetta del lignaggio/curriculum mostrata in libreria, hub e navigazione.
  lineageLabel: "Scuola Chang",
  // Prefisso file per l'export GDPR (<slug>-export-YYYY-MM-DD.json).
  exportSlug: "fesk-practice",
  lang: "it",
  locale: "it_IT",
  themeColor: "#080808",
  backgroundColor: "#080808",
  logoUrl: "/icons/icon-512.png",
  iconMarkUrl: "/icons/icon-192.png",
  logoSurface: "transparent" as LogoSurface,
  logoShape: "emblem" as LogoShape,
  notificationIcon: "/icons/icon-192.png",
  platform: {
    name: "Skill Practice",
    url: "https://skill-practice-landing.vercel.app",
    showPoweredBy: true,
  },
  calendar: {
    sourceUrl: "https://www.feskfongttai.it/la-f-e-s-k/eventi/calendario.html",
    feedUrl:
      "https://calendar.google.com/calendar/ical/c_21b2296138d499b918f2f950fb93be1b499adb800503e2adcf598aba5b511ee9%40group.calendar.google.com/public/basic.ics",
    timeZone: "Europe/Rome",
  },
  landing: {
    motto: "Fong Ttai",
    // Ideogrammi indicativi (abbondanza + pace): DA CONFERMARE con FESK.
    ideogram: "豐泰",
    subtitle: "",
  },
  translations: {
    fr: {
      description: "Pratique guidée du Kung Fu traditionnel FESK",
      lineageLabel: "École Chang",
      landingSubtitle: "",
    },
  },
} as const;

export function localizedBrand(locale: string) {
  return locale.startsWith("fr")
    ? {
        ...brand,
        description: brand.translations.fr.description,
        lineageLabel: brand.translations.fr.lineageLabel,
        landing: {
          ...brand.landing,
          subtitle: brand.translations.fr.landingSubtitle || brand.landing.subtitle,
        },
      }
    : brand;
}
