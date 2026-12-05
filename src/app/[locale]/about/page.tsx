import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookOpen, Gift, Languages, Lock, Microscope, ShieldCheck, Sprout } from "lucide-react";
import { LeafMark } from "@/components/brand/logo";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, localeMeta, locales } from "@/i18n/config";
import { getBooks, getLessons, getDictionary as getGlossary } from "@/lib/content/repository";
import { grades } from "@/data/grades";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.about.title, description: dict.about.lead };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const [books, lessons, glossary] = await Promise.all([getBooks(), getLessons(), getGlossary()]);

  const values = [
    { icon: Microscope, title: dict.about.v1title, text: dict.about.v1text },
    { icon: Languages, title: dict.about.v2title, text: dict.about.v2text },
    { icon: Lock, title: dict.about.v3title, text: dict.about.v3text },
    { icon: Gift, title: dict.about.v4title, text: dict.about.v4text },
  ];

  return (
    <>
      <PageHero eyebrow={dict.nav.about} title={dict.about.title} text={dict.about.lead}>
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge tone="brand">
            <Sprout className="h-3.5 w-3.5" />
            {books.length} {dict.home.statBooks}
          </Badge>
          <Badge tone="outline">{grades.length} {dict.home.statGrades}</Badge>
          <Badge tone="outline">{lessons.length} {dict.home.statLessons}</Badge>
          <Badge tone="outline">{glossary.length} {dict.dictionary.terms}</Badge>
        </div>
      </PageHero>

      <section className="container-page py-12">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="surface-card p-7 sm:p-9">
            <p className="eyebrow">{dict.about.missionTitle}</p>
            <h2 className="mt-3 text-2xl font-semibold leading-snug text-ink sm:text-3xl">{dict.about.missionText}</h2>
            <p className="mt-5 text-[14px] leading-relaxed text-muted">{dict.about.howText}</p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { value: String(books.length), label: dict.library.totalBooks },
                { value: String(grades.length), label: dict.home.statGrades },
                { value: String(lessons.length), label: dict.home.statLessons },
                { value: "3", label: dict.home.statLanguages },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl bg-brand-soft/60 p-3.5">
                  <p className="font-display text-xl font-semibold text-brand">{item.value}</p>
                  <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-brand/20 bg-gradient-to-br from-emerald-800 via-emerald-900 to-teal-950 p-7 text-white sm:p-9">
            <LeafMark className="h-12 w-12 [&_rect]:opacity-20" />
            <p className="mt-6 font-display text-2xl font-semibold leading-snug">{dict.about.honestyTitle}</p>
            <p className="mt-3 text-[13px] leading-relaxed text-emerald-50/85">{dict.about.honestyText}</p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold">
              <ShieldCheck className="h-3.5 w-3.5" />
              {dict.footer.note}
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-ink">{dict.about.valuesTitle}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="surface-card p-5">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <value.icon className="h-[18px] w-[18px]" />
                </span>
                <h3 className="mt-4 text-[13.5px] font-semibold text-ink">{value.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{value.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="surface-card p-7">
            <p className="eyebrow">{dict.about.languagesTitle}</p>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">{dict.about.languagesText}</p>
            <div className="mt-5 flex flex-col gap-2">
              {locales.map((option) => (
                <div key={option} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-canvas/50 px-4 py-3">
                  <span className="text-[13px] font-semibold text-ink">
                    {localeMeta[option].flag} {localeMeta[option].label}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                    {localeMeta[option].htmlLang}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card flex flex-col justify-between gap-6 p-7">
            <div>
              <p className="eyebrow">{dict.about.ctaTitle}</p>
              <h2 className="mt-2 text-2xl font-semibold text-ink">{dict.about.ctaTitle}</h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{dict.about.ctaText}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={`/${locale}/register`}>
                <BookOpen className="h-4 w-4" />
                {dict.nav.register}
              </ButtonLink>
              <ButtonLink href={`/${locale}/library`} variant="secondary">
                {dict.library.viewShelf}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
