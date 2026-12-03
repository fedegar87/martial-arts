import type { Messages } from "@/i18n/messages";
import type { Locale } from "@/i18n/locales";
import { faqEntries } from "@/i18n/messages";
import { siteConfig } from "@/lib/site-config";

export function StructuredData({ messages, locale }: { messages: Messages; locale: Locale }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: siteConfig.name,
        applicationCategory: "EducationalApplication",
        operatingSystem: "iOS, Android, Web",
        inLanguage: ["it", "fr"],
        description: messages.meta.description,
        url: `${siteConfig.siteUrl}/${locale}`,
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
        inLanguage: locale,
        mainEntity: faqEntries(messages.faq).map((item) => ({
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
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
