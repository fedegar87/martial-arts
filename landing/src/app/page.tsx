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

export default function HomePage() {
  const formEnabled = getContactDelivery() !== null;

  return (
    <>
      <StructuredData />
      <Navbar formEnabled={formEnabled} />
      <main id="contenuto" className="flex-1">
        <Hero formEnabled={formEnabled} />
        <AppGallery />
        <CompareSection />
        <TrustSection />
        <PilotSteps />
        <Faq />
        <ContactSection formEnabled={formEnabled} />
      </main>
      <Footer />
    </>
  );
}
