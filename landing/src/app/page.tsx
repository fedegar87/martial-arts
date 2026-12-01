import { ContactSection } from "@/components/ContactSection";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PilotStepsAndFaq } from "@/components/PilotStepsAndFaq";
import { StructuredData } from "@/components/StructuredData";
import { getContactDelivery } from "@/lib/contact-delivery";

export default function HomePage() {
  const formEnabled = getContactDelivery() !== null;

  return (
    <>
      <StructuredData />
      <Navbar />
      <main id="contenuto" className="flex-1">
        <Hero />
        <FeatureShowcase />
        <PilotStepsAndFaq />
        <ContactSection formEnabled={formEnabled} />
      </main>
      <Footer />
    </>
  );
}
