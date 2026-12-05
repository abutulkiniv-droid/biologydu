"use client";

import { useActionState } from "react";
import { Loader2, Save } from "lucide-react";
import { updateProfileAction } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/auth/types";
import { FieldError, FormAlert, Input, Label, Select } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { localeMeta, locales } from "@/i18n/config";
import { grades } from "@/data/grades";
import { pick } from "@/lib/content/types";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/types";

export function ProfileForm({
  locale,
  dict,
  fullName,
  grade,
  preferredLocale,
}: {
  locale: string;
  dict: Dictionary;
  fullName: string;
  grade: number | null;
  preferredLocale: Locale;
}) {
  const [state, formAction, pending] = useActionState(updateProfileAction, initialActionState);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="locale" value={locale} />

      {state.status === "error" && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
      {state.status === "success" && state.message ? <FormAlert tone="success">{state.message}</FormAlert> : null}

      <div>
        <Label htmlFor="profile-name">{dict.profile.fullName}</Label>
        <Input id="profile-name" name="fullName" defaultValue={fullName} required minLength={2} autoComplete="name" />
        <FieldError>{state.fieldErrors?.fullName}</FieldError>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="profile-grade">{dict.profile.grade}</Label>
          <Select id="profile-grade" name="grade" defaultValue={grade ?? ""} required>
            <option value="" disabled>
              {dict.auth.selectGrade}
            </option>
            {grades.map((item) => (
              <option key={item.grade} value={item.grade}>
                {pick(item.name, locale as Locale)}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="profile-language">{dict.profile.preferredLanguage}</Label>
          <Select id="profile-language" name="locale" defaultValue={preferredLocale}>
            {locales.map((option) => (
              <option key={option} value={option}>
                {localeMeta[option].label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <Button type="submit" disabled={pending} className="mt-1 w-full sm:w-auto">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        {pending ? dict.common.saving : dict.profile.saveChanges}
      </Button>
    </form>
  );
}
