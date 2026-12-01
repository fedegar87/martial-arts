// Marchio neutro: le schermate pubbliche non mostrano il marchio di una federazione.
export const brand = {
  appName: "Skill Practice",
  shortName: "Skill Practice",
  description: "Pratica guidata del Kung Fu tradizionale",
  federationName: "Scuola dimostrativa",
  supportEmail: "info@example.com",
  lineageLabel: "Scuola Chang",
  exportSlug: "skill-practice",
  lang: "it",
  locale: "it_IT",
  themeColor: "#080808",
  backgroundColor: "#080808",
  notificationIcon: "/icons/icon-192.png",
  calendar: { sourceUrl: "", feedUrl: "", timeZone: "Europe/Rome" },
  landing: { motto: "", ideogram: "" },
  translations: {
    fr: {
      description: "Pratique guidée du Kung Fu traditionnel",
      lineageLabel: "École Chang",
    },
  },
};

export function localizedBrand(locale) {
  return locale.startsWith("fr")
    ? { ...brand, ...brand.translations.fr }
    : brand;
}
