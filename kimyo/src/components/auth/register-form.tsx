"use client";

import { useActionState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import { registerAction } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/auth/types";
import { FormAlert, FieldError, Input, Label, Select } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { interpolate } from "@/i18n/get-dictionary";
import { localeMeta, locales } from "@/i18n/config";
import { grades } from "@/data/grades";
import { pick } from "@/lib/content/types";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/types";

export function RegisterForm({ locale, dict }: { locale: string; dict: Dictionary }) {
  const [state, formAction, pending] = useActionState(registerAction, initialActionState);

  if (state.status === "success" && state.step === "verify") {
    return (
      <div className="flex flex-col items-start gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-5 w-5" />
        </span>
        <h2 className="text-lg font-semibold text-ink">{dict.auth.checkEmail}</h2>
        <p className="text-[13px] leading-relaxed text-muted">
          {interpolate(dict.auth.checkEmailText, { email: state.email ?? "" })}
        </p>
        <Link href={`/${locale}/login`} className="text-[12.5px] font-semibold text-brand">
          {dict.auth.backToLogin}
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      {state.status === "error" && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}

      <div>
        <Label htmlFor="register-name">{dict.auth.fullName}</Label>
        <Input
          id="register-name"
          name="fullName"
          autoComplete="name"
          required
          placeholder={dict.auth.fullNamePlaceholder}
        />
        <FieldError>{state.fieldErrors?.fullName}</FieldError>
      </div>

      <div>
        <Label htmlFor="register-email">{dict.auth.email}</Label>
        <Input
          id="register-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={dict.auth.emailPlaceholder}
        />
        <FieldError>{state.fieldErrors?.email}</FieldError>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="register-password">{dict.auth.password}</Label>
          <Input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            placeholder={dict.auth.passwordPlaceholder}
          />
          <FieldError>{state.fieldErrors?.password}</FieldError>
        </div>
        <div>
          <Label htmlFor="register-confirm">{dict.auth.confirmPassword}</Label>
          <Input
            id="register-confirm"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            placeholder={dict.auth.passwordPlaceholder}
          />
          <FieldError>{state.fieldErrors?.confirmPassword}</FieldError>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="register-grade">{dict.auth.grade}</Label>
          <Select id="register-grade" name="grade" required defaultValue="">
            <option value="" disabled>
              {dict.auth.selectGrade}
            </option>
            {grades.map((grade) => (
              <option key={grade.grade} value={grade.grade}>
                {pick(grade.name, locale as Locale)}
              </option>
            ))}
          </Select>
          <FieldError>{state.fieldErrors?.grade}</FieldError>
        </div>
        <div>
          <Label htmlFor="register-language">{dict.auth.preferredLanguage}</Label>
          <Select id="register-language" name="locale" defaultValue={locale}>
            {locales.map((option) => (
              <option key={option} value={option}>
                {localeMeta[option].label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <p className="text-[11.5px] leading-relaxed text-muted">{dict.auth.agree}</p>

      <Button type="submit" disabled={pending} className="w-full" size="lg">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {pending ? dict.auth.registering : dict.auth.register}
      </Button>
    </form>
  );
}
