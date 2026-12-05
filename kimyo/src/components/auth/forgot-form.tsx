"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { forgotPasswordAction } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/auth/types";
import { FormAlert, Input, Label } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function ForgotForm({ locale, dict }: { locale: string; dict: Dictionary }) {
  const [state, formAction, pending] = useActionState(forgotPasswordAction, initialActionState);

  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      <input type="hidden" name="locale" value={locale} />

      {state.status === "error" && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
      {state.status === "success" && state.message ? <FormAlert tone="success">{state.message}</FormAlert> : null}

      <div>
        <Label htmlFor="forgot-email">{dict.auth.email}</Label>
        <Input
          id="forgot-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={dict.auth.emailPlaceholder}
        />
      </div>

      <Button type="submit" disabled={pending} className="w-full" size="lg">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {pending ? dict.auth.sendingReset : dict.auth.sendReset}
      </Button>

      <Link href={`/${locale}/login`} className="text-center text-[12.5px] font-semibold text-brand">
        {dict.auth.backToLogin}
      </Link>
    </form>
  );
}
