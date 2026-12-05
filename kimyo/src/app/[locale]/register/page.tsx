import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AuthShell, SetupNotice } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { getSession } from "@/lib/auth/session";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.auth.registerTitle, robots: { index: false } };
}

export default async function RegisterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const session = await getSession();

  if (session.user) redirect(`/${locale}/dashboard`);

  return (
    <AuthShell
      title={dict.auth.registerTitle}
      subtitle={dict.auth.registerSubtitle}
      footer={
        <span>
          {dict.auth.haveAccount}{" "}
          <Link href={`/${locale}/login`} className="font-semibold text-brand">
            {dict.auth.signInLink}
          </Link>
        </span>
      }
    >
      {session.configured ? (
        <RegisterForm locale={locale} dict={dict} />
      ) : (
        <SetupNotice locale={locale} dict={dict.setup} />
      )}
    </AuthShell>
  );
}
