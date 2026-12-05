"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useParams } from "next/navigation";
import { buttonStyles } from "@/components/ui/button";

export default function LocaleError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale === "ru" || params?.locale === "en" ? params.locale : "uz";

  useEffect(() => {
    console.error(error);
  }, [error]);

  const copy = {
    uz: {
      title: "Xatolik yuz berdi",
      text: "Kutilmagan xatolik yuz berdi. Iltimos, birozdan so‘ng qayta urinib ko‘ring.",
      retry: "Qayta urinish",
      home: "Bosh sahifa",
    },
    ru: {
      title: "Произошла ошибка",
      text: "Возникла непредвиденная ошибка. Попробуйте ещё раз через момент.",
      retry: "Повторить",
      home: "Главная",
    },
    en: {
      title: "Something went wrong",
      text: "An unexpected error occurred. Please try again in a moment.",
      retry: "Try again",
      home: "Back to homepage",
    },
  }[locale];

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">500</p>
      <h1 className="mt-2 text-3xl font-semibold text-ink">{copy.title}</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{copy.text}</p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={reset} className={buttonStyles({ variant: "primary" })}>
          {copy.retry}
        </button>
        <Link href={`/${locale}`} className={buttonStyles({ variant: "secondary" })}>
          {copy.home}
        </Link>
      </div>
    </div>
  );
}
