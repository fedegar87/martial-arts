import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Informativa sulla privacy",
  description:
    "Informativa essenziale sul trattamento dei dati di contatto per il sito informativo di Skill Practice.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main
        id="contenuto"
        className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6 sm:py-20"
      >
        <p className="section-label">Informativa essenziale</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-foreground">
          Privacy e dati di contatto
        </h1>

        <div className="surface-card mt-8 space-y-6 rounded-xl p-6 text-sm leading-relaxed text-muted-foreground sm:p-8">
          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-foreground">
              1. Finalità della raccolta
            </h2>
            <p>
              I dati inseriti volontariamente nel modulo di richiesta pilota
              (nome, scuola e città, email o numero di telefono) sono
              utilizzati esclusivamente per rispondere alla richiesta di
              dimostrazione o attivazione di un test gratuito di{" "}
              {siteConfig.name}. Il modulo li recapita via email tramite il
              servizio di invio Resend.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-foreground">
              2. Cookie e tracciamento
            </h2>
            <p>
              Questa pagina informativa non installa cookie di profilazione,
              pixel pubblicitari o strumenti di tracciamento di terze parti.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-foreground">
              3. Conservazione e diritti
            </h2>
            <p>
              I dati inviati via email o WhatsApp non vengono ceduti a terzi né
              utilizzati per newsletter commerciali. Puoi chiederne in qualunque
              momento la cancellazione rispondendo sullo stesso canale di
              contatto.
            </p>
          </section>
        </div>

        <div className="mt-8">
          <Link href="/" className="btn-outline">
            Torna alla pagina principale
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
