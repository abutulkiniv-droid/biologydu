import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { SetupNotice } from "@/components/auth/auth-shell";
import { AppearanceSettings } from "@/components/student/appearance-settings";
import { SettingsForm } from "@/components/student/settings-form";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { getSession } from "@/lib/auth/session";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.settings.title, robots: { index: false } };
}

export default async function SettingsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const session = await getSession();

  if (!session.user || !session.profile) redirect(`/${locale}/login?next=/${locale}/settings`);

  return (
    <>
      <PageHero eyebrow={dict.nav.settings} title={dict.settings.title} text={dict.settings.subtitle} />

      <section className="container-page py-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <AppearanceSettings
            locale={locale}
            labels={{
              appearance: dict.settings.appearance,
              appearanceText: dict.settings.appearanceText,
              languageTitle: dict.settings.languageTitle,
              languageText: dict.settings.languageText,
              light: dict.common.light,
              dark: dict.common.dark,
              system: dict.common.system,
              privacyTitle: dict.settings.privacyTitle,
              privacyText: dict.settings.privacyText,
              clearLocal: dict.settings.clearLocal,
              clearLocalText: dict.settings.clearLocalText,
              cleared: dict.settings.cleared,
            }}
          />

          <div className="flex flex-col gap-5">
            {session.configured ? (
              <SettingsForm
                locale={locale}
                dict={dict}
                prefs={{
                  lessons: session.profile.notifyLessons,
                  quizzes: session.profile.notifyQuizzes,
                  news: session.profile.notifyNews,
                }}
              />
            ) : (
              <SetupNotice locale={locale} dict={dict.setup} />
            )}
            <div className="rounded-3xl border border-line bg-surface/70 p-6">
              <h2 className="text-[13px] font-semibold text-ink">{dict.profile.privacyTitle}</h2>
              <p className="mt-2 text-[11.5px] leading-relaxed text-muted">{dict.profile.privacyText}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
