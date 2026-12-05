import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { LogOut, Mail, ShieldCheck, UserRound } from "lucide-react";
import { ProfileForm } from "@/components/student/profile-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, localeMeta } from "@/i18n/config";
import { getSession } from "@/lib/auth/session";
import { logoutAction } from "@/lib/auth/actions";
import { getGradeInfo } from "@/data/grades";
import { pick } from "@/lib/content/types";
import { formatDate } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.profile.title, robots: { index: false } };
}

export default async function ProfilePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const session = await getSession();

  if (!session.user || !session.profile) redirect(`/${locale}/login?next=/${locale}/profile`);
  const profile = session.profile;
  const gradeInfo = profile.grade ? getGradeInfo(profile.grade) : undefined;

  return (
    <>
      <PageHero eyebrow={dict.nav.studentArea} title={dict.profile.title} text={dict.profile.subtitle} />

      <section className="container-page py-10">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div className="surface-card p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-ink">{dict.profile.title}</h2>
            <p className="mt-1 text-[12.5px] text-muted">{dict.profile.accountType}</p>
            <div className="mt-6">
              <ProfileForm
                locale={locale}
                dict={dict}
                fullName={profile.fullName}
                grade={profile.grade}
                preferredLocale={profile.preferredLocale}
              />
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="surface-card p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft font-display text-base font-bold text-brand">
                  {(profile.fullName || profile.email).slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-ink">{profile.fullName || dict.profile.accountType}</p>
                  <p className="truncate text-[12px] text-muted">{profile.email}</p>
                </div>
              </div>
              <dl className="mt-5 space-y-3 text-[12.5px]">
                <div className="flex items-center justify-between gap-3">
                  <dt className="inline-flex items-center gap-1.5 text-muted">
                    <Mail className="h-3.5 w-3.5" />
                    {dict.profile.email}
                  </dt>
                  <dd className="truncate font-medium text-ink">{profile.email}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="inline-flex items-center gap-1.5 text-muted">
                    <UserRound className="h-3.5 w-3.5" />
                    {dict.profile.grade}
                  </dt>
                  <dd>
                    <Badge tone="brand">{gradeInfo ? pick(gradeInfo.name, locale) : dict.common.notAvailable}</Badge>
                  </dd>
                </div>
                {profile.createdAt ? (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-muted">{dict.dashboard.memberSince}</dt>
                    <dd className="font-medium text-ink">
                      {formatDate(profile.createdAt, localeMeta[locale].dateLocale)}
                    </dd>
                  </div>
                ) : null}
              </dl>
              <p className="mt-4 rounded-xl bg-elevated/70 px-3 py-2 text-[11px] leading-relaxed text-muted">
                {dict.profile.emailNote}
              </p>
            </div>

            <div className="rounded-3xl border border-dashed border-brand/30 bg-brand-soft/40 p-5">
              <h3 className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink">
                <ShieldCheck className="h-4 w-4 text-brand" />
                {dict.profile.privacyTitle}
              </h3>
              <p className="mt-2 text-[11.5px] leading-relaxed text-muted">{dict.profile.privacyText}</p>
            </div>

            <div className="surface-card p-6">
              <h3 className="text-[12.5px] font-semibold text-ink">{dict.profile.dangerZone}</h3>
              <p className="mt-1 text-[11.5px] text-muted">{dict.profile.signOutText}</p>
              <form action={logoutAction} className="mt-3">
                <input type="hidden" name="locale" value={locale} />
                <Button type="submit" variant="secondary" size="sm">
                  <LogOut className="h-3.5 w-3.5" />
                  {dict.profile.signOut}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
