import { faqEntries, siteConfig } from "@/lib/site-config";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: siteConfig.name,
        applicationCategory: "EducationalApplication",
        operatingSystem: "iOS, Android, Web",
        inLanguage: "it",
        description: siteConfig.description,
        url: siteConfig.siteUrl,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
          description: "Pilota gratuito di 30 giorni per scuole e maestri",
        },
      },
      {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.siteUrl,
        ...(siteConfig.contactEmail
          ? { email: siteConfig.contactEmail }
          : {}),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqEntries.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
