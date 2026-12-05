import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowRight,
  Bell,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  GraduationCap,
  NotebookPen,
  Percent,
  Sparkles,
  Trophy,
} from "lucide-react";
import { NotificationActions } from "@/components/dashboard/notification-actions";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState, ProgressBar } from "@/components/ui/card";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, localeMeta } from "@/i18n/config";
import { getSession } from "@/lib/auth/session";
import { getDashboardData } from "@/lib/student/queries";
import { pick } from "@/lib/content/types";
import { getGradeInfo } from "@/data/grades";
import { formatDate, percent } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.dashboard.welcome, robots: { index: false } };
}

export default async function DashboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const session = await getSession();

  if (!session.user || !session.profile) redirect(`/${locale}/login?next=/${locale}/dashboard`);
  const data = await getDashboardData();
  if (!data) redirect(`/${locale}/login?next=/${locale}/dashboard`);

  const gradeInfo = session.profile.grade ? getGradeInfo(session.profile.grade) : undefined;
  const progressPercent = percent(data.completedLessons, data.totalGradeLessons);
  const unreadCount = data.notifications.filter((item) => !item.read).length;

  const stats = [
    { label: dict.dashboard.completedLessons, value: `${data.completedLessons}/${data.totalGradeLessons}`, icon: CheckCircle2 },
    { label: dict.dashboard.completedTests, value: String(data.quizAttempts), icon: ClipboardCheck },
    {
      label: dict.dashboard.averageScore,
      value: data.averageScore === null ? "—" : `${data.averageScore}%`,
      icon: Percent,
    },
    { label: dict.dashboard.savedBooks, value: String(data.bookmarkCount), icon: Bookmark },
  ];

  const milestones = [
    { label: dict.dashboard.firstLesson, done: data.milestones.firstLesson },
    { label: dict.dashboard.firstQuiz, done: data.milestones.firstQuiz },
    { label: dict.dashboard.fiveBookmarks, done: data.milestones.fiveBookmarks },
  ];

  return (
    <>
      <PageHero eyebrow={dict.nav.studentArea} title={`${dict.dashboard.welcome}, ${session.profile.fullName.split(" ")[0] || ""}`.trim()} text={dict.dashboard.greeting}>
        <div className="flex flex-wrap items-center gap-2.5">
          {gradeInfo ? (
            <Badge tone="brand">
              <GraduationCap className="h-3.5 w-3.5" />
              {pick(gradeInfo.name, locale)}
            </Badge>
          ) : null}
          <Badge tone="outline">{session.profile.email}</Badge>
          {session.profile.createdAt ? (
            <span className="text-[12px] text-muted">
              {dict.dashboard.memberSince} {formatDate(session.profile.createdAt, localeMeta[locale].dateLocale)}
            </span>
          ) : null}
        </div>
      </PageHero>

      <section className="container-page py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="surface-card p-5">
              <div className="flex items-center justify-between">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-soft text-brand">
                  <stat.icon className="h-4 w-4" />
                </span>
                <Sparkles className="h-3.5 w-3.5 text-muted/50" />
              </div>
              <p className="mt-4 font-display text-2xl font-semibold text-ink">{stat.value}</p>
              <p className="mt-1 text-[11.5px] font-medium uppercase tracking-[0.1em] text-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="surface-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">{dict.dashboard.learningProgress}</p>
                <p className="mt-1.5 text-[13px] text-muted">{dict.dashboard.progressText}</p>
              </div>
              <span className="font-display text-3xl font-semibold text-brand">{progressPercent}%</span>
            </div>
            <ProgressBar value={progressPercent} className="mt-4" label={dict.dashboard.learningProgress} />
            <div className="mt-5 flex flex-wrap gap-2">
              <ButtonLink href={`/${locale}/lessons`} size="sm">
                <NotebookPen className="h-3.5 w-3.5" />
                {dict.dashboard.browseLessons}
              </ButtonLink>
              <ButtonLink href={`/${locale}/tests`} size="sm" variant="secondary">
                <ClipboardCheck className="h-3.5 w-3.5" />
                {dict.dashboard.takeTest}
              </ButtonLink>
              <ButtonLink href={`/${locale}/bookmarks`} size="sm" variant="ghost">
                {dict.nav.bookmarks}
              </ButtonLink>
            </div>
          </div>

          <div className="surface-card p-6">
            <p className="eyebrow">{dict.dashboard.achievements}</p>
            <ul className="mt-4 space-y-3">
              {milestones.map((milestone) => (
                <li key={milestone.label} className="flex items-center gap-3">
                  <span
                    className={
                      milestone.done
                        ? "grid h-8 w-8 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        : "grid h-8 w-8 place-items-center rounded-xl bg-elevated text-muted"
                    }
                  >
                    {milestone.done ? <Trophy className="h-4 w-4" /> : <Flame className="h-4 w-4" />}
                  </span>
                  <span className="flex-1 text-[12.5px] font-medium text-ink/80">{milestone.label}</span>
                  <span className="text-[11px] font-semibold text-muted">{milestone.done ? "✓" : dict.dashboard.notYet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <section className="surface-card p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
                <NotebookPen className="h-4 w-4 text-brand" />
                {dict.dashboard.recentLessons}
              </h2>
              <Link href={`/${locale}/lessons`} className="text-[11.5px] font-semibold text-brand">
                {dict.common.viewAll}
              </Link>
            </div>
            {data.lessonProgress.length ? (
              <ul className="mt-4 space-y-2.5">
                {data.lessonProgress.map((lesson) => (
                  <li key={lesson.slug}>
                    <Link
                      href={`/${locale}/lessons/${lesson.slug}`}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-canvas/50 px-4 py-3 transition hover:border-brand/30"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[12.5px] font-semibold text-ink">{pick(lesson.title, locale)}</p>
                        <p className="mt-0.5 text-[11px] text-muted">
                          {formatDate(lesson.updatedAt, localeMeta[locale].dateLocale)}
                        </p>
                      </div>
                      <Badge tone={lesson.status === "completed" ? "success" : "brand"}>
                        {lesson.status === "completed" ? dict.status.completed : dict.status.inProgress}
                      </Badge>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState className="mt-4 py-8" title={dict.dashboard.noLessons} action={<Link href={`/${locale}/lessons`} className="text-[12px] font-semibold text-brand">{dict.dashboard.browseLessons}</Link>} />
            )}
          </section>

          <section className="surface-card p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
                <BookOpen className="h-4 w-4 text-brand" />
                {dict.dashboard.readingHistory}
              </h2>
              <Link href={`/${locale}/library`} className="text-[11.5px] font-semibold text-brand">
                {dict.dashboard.browseLibrary}
              </Link>
            </div>
            {data.reading.length ? (
              <ul className="mt-4 space-y-3">
                {data.reading.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/${locale}/library/${item.slug}`} className="block rounded-2xl border border-line bg-canvas/50 px-4 py-3 transition hover:border-brand/30">
                      <div className="flex items-center justify-between gap-3">
                        <p className="truncate text-[12.5px] font-semibold text-ink">{pick(item.title, locale)}</p>
                        <span className="text-[11px] font-semibold text-brand">{item.percent}%</span>
                      </div>
                      <ProgressBar value={item.percent} className="mt-2 h-1.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState className="mt-4 py-8" title={dict.dashboard.noBooks} action={<Link href={`/${locale}/library`} className="text-[12px] font-semibold text-brand">{dict.dashboard.browseLibrary}</Link>} />
            )}
          </section>

          <section className="surface-card p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
                <ClipboardCheck className="h-4 w-4 text-brand" />
                {dict.dashboard.quizHistory}
              </h2>
              <Link href={`/${locale}/tests`} className="text-[11.5px] font-semibold text-brand">
                {dict.dashboard.takeTest}
              </Link>
            </div>
            {data.attempts.length ? (
              <ul className="mt-4 space-y-2">
                {data.attempts.map((attempt) => {
                  const scorePercent = Math.round((attempt.score / Math.max(1, attempt.total)) * 100);
                  return (
                    <li key={attempt.id}>
                      <Link
                        href={`/${locale}/tests/${attempt.quizSlug}`}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 transition hover:border-brand/30"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[12px] font-semibold text-ink">{pick(attempt.quizTitle, locale)}</p>
                          <p className="mt-0.5 text-[10.5px] text-muted">
                            {formatDate(attempt.createdAt, localeMeta[locale].dateLocale)}
                          </p>
                        </div>
                        <Badge tone={scorePercent >= 60 ? "success" : "warning"}>{scorePercent}%</Badge>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <EmptyState className="mt-4 py-8" title={dict.dashboard.noAttempts} action={<Link href={`/${locale}/tests`} className="text-[12px] font-semibold text-brand">{dict.dashboard.takeTest}</Link>} />
            )}
          </section>

          <section className="surface-card p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
                <Bookmark className="h-4 w-4 text-brand" />
                {dict.dashboard.savedBooks}
              </h2>
              <Link href={`/${locale}/bookmarks`} className="text-[11.5px] font-semibold text-brand">
                {dict.common.viewAll}
              </Link>
            </div>
            {data.bookmarks.length ? (
              <ul className="mt-4 grid gap-2">
                {data.bookmarks.map((book) => (
                  <li key={book.slug}>
                    <Link
                      href={`/${locale}/library/${book.slug}`}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 transition hover:border-brand/30"
                    >
                      <p className="min-w-0 truncate text-[12px] font-semibold text-ink">{pick(book.title, locale)}</p>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState className="mt-4 py-8" title={dict.dashboard.noBooks} />
            )}
          </section>
        </div>

        <section className="surface-card mt-6 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
              <Bell className="h-4 w-4 text-brand" />
              {dict.dashboard.notifications}
              {unreadCount ? <Badge tone="brand">{unreadCount}</Badge> : null}
            </h2>
            {unreadCount ? <NotificationActions locale={locale} label={dict.dashboard.markRead} /> : null}
          </div>
          {data.notifications.length ? (
            <ul className="mt-4 grid gap-2.5 md:grid-cols-2">
              {data.notifications.map((notification) => (
                <li
                  key={notification.id}
                  className="rounded-2xl border border-line bg-canvas/50 px-4 py-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[12.5px] font-semibold text-ink">{pick(notification.title, locale)}</p>
                    <span
                      className={
                        notification.read
                          ? "mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-line"
                          : "mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                      }
                    />
                  </div>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-muted">{pick(notification.body, locale)}</p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-[10.5px] text-muted">
                      {formatDate(notification.createdAt, localeMeta[locale].dateLocale)}
                    </span>
                    {notification.link ? (
                      <Link href={notification.link} className="text-[10.5px] font-semibold text-brand">
                        {dict.common.learnMore} →
                      </Link>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[12.5px] text-muted">{dict.dashboard.noNotifications}</p>
          )}
        </section>
      </section>
    </>
  );
}
