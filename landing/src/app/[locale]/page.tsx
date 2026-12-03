import { AppGallery } from "@/components/AppGallery";
import { CompareSection } from "@/components/CompareSection";
import { ContactSection } from "@/components/ContactSection";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PilotSteps } from "@/components/PilotSteps";
import { StructuredData } from "@/components/StructuredData";
import { TrustSection } from "@/components/TrustSection";
import { getContactDelivery } from "@/lib/contact-config";

import { pageLanguage, pageMetadata, type LocaleParams } from "@/i18n/page";

export async function generateMetadata({ params }: LocaleParams) {
  const { locale, messages } = await pageLanguage(params);
  return pageMetadata(locale, messages, "");
}

export default async function HomePage({ params }: LocaleParams) {
  const { locale, messages } = await pageLanguage(params);
  const formEnabled = getContactDelivery() !== null;

  return (
    <>
      <StructuredData messages={messages} locale={locale} />
      <Navbar messages={messages} locale={locale} formEnabled={formEnabled} />
      <main id="contenuto" className="flex-1">
        <Hero messages={messages} locale={locale} formEnabled={formEnabled} />
        <AppGallery messages={messages} locale={locale} />
        <CompareSection messages={messages} />
        <TrustSection messages={messages} />
        <PilotSteps messages={messages} />
        <Faq messages={messages} />
        <ContactSection messages={messages} locale={locale} formEnabled={formEnabled} />
      </main>
      <Footer messages={messages} locale={locale} />
    </>
  );
}
