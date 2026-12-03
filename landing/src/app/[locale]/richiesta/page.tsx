import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { getContactDelivery } from "@/lib/contact-config";
import { Navbar } from "@/components/Navbar";
import { pageLanguage, type LocaleParams } from "@/i18n/page";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { messages } = await pageLanguage(params);
  return { title: messages.form.title, robots: { index: false, follow: false } };
}

export default async function ContactReplyPage({
  params, searchParams,
}: LocaleParams & {
  searchParams: Promise<{ esito?: string }>;
}) {
  const { locale, messages } = await pageLanguage(params);
  const sent = (await searchParams).esito === "inviata";
  if (!getContactDelivery()) redirect(`/${locale}`);
  return (
    <>
      <Navbar messages={messages} locale={locale} formEnabled path={sent ? "/richiesta?esito=inviata" : "/richiesta"} />
      <main id="contenuto" className="page-container max-w-[38rem] py-12">
        <p className="type-note">Skill Practice</p>
        <h1 className="type-title mt-3">{sent ? messages.form.thanks : messages.form.heading}</h1>
        <div className="mt-8">
          {sent ? <p className="type-body">{messages.form.success}</p> : <ContactForm locale={locale} labels={messages.form} primary />}
        </div>
        <nav aria-label={messages.nav.links} className="type-note mt-8 flex flex-wrap gap-6">
          <Link href={`/${locale}#contatti`} className="text-link">{messages.nav.backContact}</Link>
          <Link href={`/${locale}/privacy`} className="text-link">{messages.nav.privacy}</Link>
        </nav>
      </main>
    </>
  );
}
