import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AuthShell, SetupNotice } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { getSession } from "@/lib/auth/session";

type SearchParams = Record<string, string | string[] | undefined>;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.auth.loginTitle, robots: { index: false } };
}

export default async function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const query = await searchParams;
  const dict = getDictionary(locale);
  const session = await getSession();

  if (session.user) redirect(`/${locale}/dashboard`);

  const next = typeof query.next === "string" && query.next.startsWith("/") ? query.next : `/${locale}/dashboard`;

  return (
    <AuthShell
      title={dict.auth.loginTitle}
      subtitle={dict.auth.loginSubtitle}
      footer={
        <span>
          {dict.auth.noAccount}{" "}
          <Link href={`/${locale}/register`} className="font-semibold text-brand">
            {dict.auth.createOne}
          </Link>
        </span>
      }
    >
      {session.configured ? (
        <LoginForm locale={locale} next={next} dict={dict} />
      ) : (
        <SetupNotice locale={locale} dict={dict.setup} />
      )}
    </AuthShell>
  );
}
