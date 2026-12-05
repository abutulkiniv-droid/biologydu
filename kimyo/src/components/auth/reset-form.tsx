"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { resetPasswordAction } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/auth/types";
import { FormAlert, Input, Label } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function ResetForm({ locale, dict }: { locale: string; dict: Dictionary }) {
  const [state, formAction, pending] = useActionState(resetPasswordAction, initialActionState);

  if (state.status === "success") {
    return (
      <div className="flex flex-col gap-3">
        <FormAlert tone="success">{state.message ?? dict.auth.passwordUpdated}</FormAlert>
        <Link
          href={`/${locale}/login`}
          className="text-[13px] font-semibold text-brand"
        >
          {dict.auth.backToLogin}
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      <input type="hidden" name="locale" value={locale} />

      {state.status === "error" && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}

      <div>
        <Label htmlFor="reset-password">{dict.auth.newPassword}</Label>
        <Input
          id="reset-password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          placeholder={dict.auth.passwordPlaceholder}
        />
      </div>

      <div>
        <Label htmlFor="reset-confirm">{dict.auth.confirmPassword}</Label>
        <Input
          id="reset-confirm"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          placeholder={dict.auth.passwordPlaceholder}
        />
      </div>

      <Button type="submit" disabled={pending} className="w-full" size="lg">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {pending ? dict.auth.updatingPassword : dict.auth.updatePassword}
      </Button>
    </form>
  );
}
