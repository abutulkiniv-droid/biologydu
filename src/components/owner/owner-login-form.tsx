"use client";

import { useActionState } from "react";
import { Loader2, LockKeyhole } from "lucide-react";
import { ownerLoginAction } from "@/lib/owner/actions";
import { initialActionState } from "@/lib/auth/types";
import { Button } from "@/components/ui/button";
import { FormAlert, Input, Label } from "@/components/ui/form";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function OwnerLoginForm({ locale, dict }: { locale: string; dict: Dictionary }) {
  const [state, formAction, pending] = useActionState(ownerLoginAction, initialActionState);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="locale" value={locale} />
      {state.status === "error" && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
      <div>
        <Label htmlFor="owner-password">{dict.owner.password}</Label>
        <Input
          id="owner-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder={dict.owner.passwordPlaceholder}
        />
      </div>
      <Button type="submit" disabled={pending} className="w-full" size="lg">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <LockKeyhole className="h-4 w-4" />}
        {dict.owner.login}
      </Button>
    </form>
  );
}
