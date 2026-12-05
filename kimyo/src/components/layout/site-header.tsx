import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/types";
import { getSession } from "@/lib/auth/session";
import { HeaderClient } from "@/components/layout/header-client";

export async function SiteHeader({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const session = await getSession();

  return (
    <HeaderClient
      locale={locale}
      dict={dict}
      user={
        session.user
          ? {
              name: session.profile?.fullName || session.user.email || "",
              email: session.profile?.email || session.user.email || "",
            }
          : null
      }
    />
  );
}
