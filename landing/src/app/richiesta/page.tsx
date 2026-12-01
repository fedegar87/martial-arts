import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { getContactDelivery } from "@/lib/contact-config";
import { contactSuccessMessage } from "@/lib/contact-form";

export const metadata: Metadata = {
  title: "Richiesta di contatto",
  robots: { index: false, follow: false },
};

export default async function ContactReplyPage({
  searchParams,
}: {
  searchParams: Promise<{ esito?: string }>;
}) {
  const sent = (await searchParams).esito === "inviata";
  if (!getContactDelivery()) redirect("/");
  return (
    <main id="contenuto" className="page-container max-w-[38rem] py-12">
      <p className="type-note">Skill Practice</p>
      <h1 className="type-title mt-3">{sent ? "Grazie per la richiesta." : "Richiesta per la tua scuola"}</h1>
      <div className="mt-8">
        {sent ? <p className="type-body">{contactSuccessMessage}</p> : <ContactForm primary />}
      </div>
      <nav aria-label="Collegamenti utili" className="type-note mt-8 flex flex-wrap gap-6">
        <Link href="/#contatti" className="text-link">Torna ai contatti</Link>
        <Link href="/privacy" className="text-link">Privacy</Link>
      </nav>
    </main>
  );
}
