"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { loginAction } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/auth/types";
import { FormAlert, FieldError, Input, Label } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function LoginForm({ locale, next, dict }: { locale: string; next: string; dict: Dictionary }) {
  const [state, formAction, pending] = useActionState(loginAction, initialActionState);

  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="next" value={next} />

      {state.status === "error" && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}

      <div>
        <Label htmlFor="login-email">{dict.auth.email}</Label>
        <Input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={dict.auth.emailPlaceholder}
        />
        <FieldError>{state.fieldErrors?.email}</FieldError>
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-3">
          <Label htmlFor="login-password">{dict.auth.password}</Label>
          <Link href={`/${locale}/forgot-password`} className="mb-2 text-[11.5px] font-semibold text-brand">
            {dict.auth.forgot}
          </Link>
        </div>
        <Input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder={dict.auth.passwordPlaceholder}
        />
        <FieldError>{state.fieldErrors?.password}</FieldError>
      </div>

      <Button type="submit" disabled={pending} className="mt-1 w-full" size="lg">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {pending ? dict.auth.loggingIn : dict.auth.login}
      </Button>
    </form>
  );
}
