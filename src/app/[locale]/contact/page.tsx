import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageSquare, ShieldQuestion } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { getSession } from "@/lib/auth/session";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.contact.title, description: dict.contact.subtitle };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const session = await getSession();

  const faq = [
    { q: dict.contact.faq1q, a: dict.contact.faq1a },
    { q: dict.contact.faq2q, a: dict.contact.faq2a },
    { q: dict.contact.faq3q, a: dict.contact.faq3a },
    { q: dict.contact.faq4q, a: dict.contact.faq4a },
  ];

  return (
    <>
      <PageHero eyebrow={dict.nav.contact} title={dict.contact.title} text={dict.contact.subtitle} />

      <section className="container-page py-10">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <ContactForm locale={locale} dict={dict} signedInEmail={session.profile?.email ?? ""} />
            {!session.configured ? (
              <p className="mt-3 rounded-2xl border border-dashed border-amber-500/40 bg-amber-500/[0.07] px-4 py-3 text-[11.5px] text-amber-800 dark:text-amber-300">
                {dict.setup.contactNote}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-5">
            <div className="surface-card p-6">
              <h2 className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
                <MessageSquare className="h-4 w-4 text-brand" />
                {dict.contact.faqTitle}
              </h2>
              <div className="mt-4 divide-y divide-line">
                {faq.map((item) => (
                  <details key={item.q} className="group py-3">
                    <summary className="flex cursor-pointer list-none items-start gap-2 text-[12.5px] font-semibold text-ink">
                      <ShieldQuestion className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                      {item.q}
                    </summary>
                    <p className="mt-2 pl-5 text-[12px] leading-relaxed text-muted">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
