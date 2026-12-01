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
        className="page-container max-w-[48rem] flex-1 py-[clamp(3rem,2rem+4vw,6rem)]"
      >
        <h1 className="type-title text-foreground">
          Privacy e dati di contatto
        </h1>

        <div className="mt-10 space-y-10">
          <section>
            <h2 className="type-heading text-foreground">
              1. Finalità della raccolta
            </h2>
            <p className="type-body mt-3">
              I dati inseriti volontariamente nel modulo di richiesta pilota
              (nome, scuola e città, email o numero di telefono) sono
              utilizzati esclusivamente per rispondere alla richiesta di
              dimostrazione o attivazione di un test gratuito di{" "}
              {siteConfig.name}. Il modulo li recapita via email tramite il
              servizio di invio Resend.
            </p>
          </section>

          <section>
            <h2 className="type-heading text-foreground">
              2. Cookie e tracciamento
            </h2>
            <p className="type-body mt-3">
              Questa pagina informativa non installa cookie di profilazione,
              pixel pubblicitari o strumenti di tracciamento di terze parti.
            </p>
          </section>

          <section>
            <h2 className="type-heading text-foreground">
              3. Conservazione e diritti
            </h2>
            <p className="type-body mt-3">
              I dati inviati via email o WhatsApp non vengono ceduti a terzi né
              utilizzati per newsletter commerciali. Puoi chiederne in qualunque
              momento la cancellazione rispondendo sullo stesso canale di
              contatto.
            </p>
          </section>
        </div>

        <Link href="/" className="btn btn-quiet mt-12">
          Torna alla pagina principale
        </Link>
      </main>
      <Footer />
    </>
  );
}
