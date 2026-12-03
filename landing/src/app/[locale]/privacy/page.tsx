import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getContactDelivery } from "@/lib/contact-config";
import { privacy, privacyDetails } from "@/lib/privacy";
import { siteConfig } from "@/lib/site-config";

import { pageLanguage, pageMetadata, type LocaleParams } from "@/i18n/page";

export async function generateMetadata({ params }: LocaleParams) {
  const { locale, messages } = await pageLanguage(params);
  return pageMetadata(locale, messages, "/privacy");
}

export default async function PrivacyPage({ params }: LocaleParams) {
  const { locale, messages } = await pageLanguage(params);
  const t = messages.privacy;
  const { legalBasis, retention } = privacyDetails(locale);
  const formEnabled = getContactDelivery() !== null;
  const hasContact = Boolean(formEnabled || siteConfig.whatsappNumber || siteConfig.contactEmail);

  return (
    <>
      <Navbar locale={locale} messages={messages} path="/privacy" formEnabled={formEnabled} />
      <main
        id="contenuto"
        className="page-container max-w-[48rem] flex-1 py-[clamp(3rem,2rem+4vw,6rem)]"
      >
        <h1 className="type-title text-foreground">{t.title}</h1>
        <div className="mt-10 space-y-10">
          {(privacy.controller || privacy.rightsEmail) && (
            <section>
              <h2 className="type-heading">{t.who}</h2>
              {privacy.controller && (
                <p className="type-body mt-3">{t.controller.replace("{name}", () => privacy.controller)}</p>
              )}
              {privacy.rightsEmail && (
                <p className="type-body mt-3">
                  {t.ask}{" "}
                  <a className="text-link break-words" href={`mailto:${privacy.rightsEmail}`}>
                    {privacy.rightsEmail}
                  </a>.
                </p>
              )}
            </section>
          )}

          {hasContact && (
            <section>
              <h2 className="type-heading">{t.when}</h2>
              <p className="type-body mt-3">
                {t.info}
              </p>
              <ul className="type-body mt-3 list-disc space-y-2 pl-5">
                {siteConfig.whatsappNumber && (
                  <li>{t.whatsapp}</li>
                )}
                {siteConfig.contactEmail && (
                  <li>{t.email}</li>
                )}
                {formEnabled && (
                  <li>{t.form}</li>
                )}
              </ul>
              {legalBasis && <p lang={legalBasis.lang} className="type-body mt-3">{legalBasis.text}</p>}
            </section>
          )}

          <section>
            <h2 className="type-heading">{t.browsing}</h2>
            <p className="type-body mt-3">
              {t.hosting} {t.cookie}
            </p>
          </section>

          <section>
            <h2 className="type-heading">{retention ? t.retention : t.rights}</h2>
            {retention && <p lang={retention.lang} className="type-body mt-3">{retention.text}</p>}
            <p className="type-body mt-3">
              {t.rightsText}{" "}
              <a className="text-link" href="https://www.garanteprivacy.it/">{t.authority}</a>.
            </p>
          </section>
        </div>
        <Link href={`/${locale}`} className="btn btn-quiet mt-12">
          {messages.nav.home}
        </Link>
      </main>
      <Footer messages={messages} locale={locale} />
    </>
  );
}
