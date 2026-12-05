import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuthShell, SetupNotice } from "@/components/auth/auth-shell";
import { ForgotForm } from "@/components/auth/forgot-form";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { getSession } from "@/lib/auth/session";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.auth.forgotTitle, robots: { index: false } };
}

export default async function ForgotPasswordPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const session = await getSession();

  return (
    <AuthShell title={dict.auth.forgotTitle} subtitle={dict.auth.forgotSubtitle}>
      {session.configured ? <ForgotForm locale={locale} dict={dict} /> : <SetupNotice locale={locale} dict={dict.setup} />}
    </AuthShell>
  );
}
