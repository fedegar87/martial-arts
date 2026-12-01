import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getContactDelivery } from "@/lib/contact-config";
import { privacy } from "@/lib/privacy";
import { siteConfig } from "@/lib/site-config";

const title = "Privacy e dati di contatto";
const description =
  "Come vengono usati i dati di chi chiede una dimostrazione o un pilota di Skill Practice per la propria scuola.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: "/privacy",
    title,
    description,
  },
  twitter: { card: "summary", title, description },
};

export default function PrivacyPage() {
  const formEnabled = getContactDelivery() !== null;
  const hasContact = Boolean(formEnabled || siteConfig.whatsappNumber || siteConfig.contactEmail);

  return (
    <>
      <Navbar formEnabled={formEnabled} />
      <main
        id="contenuto"
        className="page-container max-w-[48rem] flex-1 py-[clamp(3rem,2rem+4vw,6rem)]"
      >
        <h1 className="type-title text-foreground">{title}</h1>
        <div className="mt-10 space-y-10">
          {(privacy.controller || privacy.rightsEmail) && (
            <section>
              <h2 className="type-heading">Chi tratta i dati</h2>
              {privacy.controller && (
                <p className="type-body mt-3">Il titolare del trattamento è {privacy.controller}.</p>
              )}
              {privacy.rightsEmail && (
                <p className="type-body mt-3">
                  Per domande sulla privacy o per esercitare i tuoi diritti puoi scrivere a{" "}
                  <a className="text-link break-words" href={`mailto:${privacy.rightsEmail}`}>
                    {privacy.rightsEmail}
                  </a>.
                </p>
              )}
            </section>
          )}

          {hasContact && (
            <section>
              <h2 className="type-heading">Quando chiedi informazioni</h2>
              <p className="type-body mt-3">
                Il recapito e le informazioni sulla scuola che scegli di condividere servono
                a rispondere alla tua richiesta e a organizzare la dimostrazione o il pilota.
              </p>
              <ul className="type-body mt-3 list-disc space-y-2 pl-5">
                {siteConfig.whatsappNumber && (
                  <li>Il link WhatsApp apre una conversazione. Se invii il messaggio, WhatsApp lo gestisce e chi ti risponde vede il tuo numero.</li>
                )}
                {siteConfig.contactEmail && (
                  <li>Il link email apre una bozza nel tuo programma di posta. L’indirizzo e il messaggio arrivano al destinatario quando scegli di inviarli.</li>
                )}
                {formEnabled && (
                  <li>Il modulo raccoglie nome, scuola e città, insieme a un’email o a un numero WhatsApp. Resend recapita la richiesta alla casella di Skill Practice.</li>
                )}
              </ul>
              {privacy.legalBasis && <p className="type-body mt-3">{privacy.legalBasis}</p>}
            </section>
          )}

          <section>
            <h2 className="type-heading">Navigazione del sito</h2>
            <p className="type-body mt-3">
              L’hosting su Vercel tratta i dati tecnici necessari a servire le pagine,
              fra cui l’indirizzo IP. Il sito non usa cookie di profilazione o pixel pubblicitari.
            </p>
          </section>

          <section>
            <h2 className="type-heading">{privacy.retention ? "Conservazione e diritti" : "I tuoi diritti"}</h2>
            {privacy.retention && <p className="type-body mt-3">{privacy.retention}</p>}
            <p className="type-body mt-3">
              Puoi chiedere l’accesso ai dati, la rettifica, la cancellazione o la limitazione
              del trattamento. Nei casi previsti puoi opporti al trattamento o chiedere la
              portabilità dei dati. Puoi presentare un reclamo al{" "}
              <a className="text-link" href="https://www.garanteprivacy.it/">Garante per la protezione dei dati personali</a>.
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
