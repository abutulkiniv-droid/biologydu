"use client";

import { useActionState } from "react";
import { Loader2, Upload } from "lucide-react";
import { addBookAction } from "@/lib/owner/actions";
import { initialActionState } from "@/lib/auth/types";
import { Button } from "@/components/ui/button";
import { FieldError, FormAlert, Input, Label, Select, Textarea } from "@/components/ui/form";
import { gradeNumbers } from "@/data/grades";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function OwnerBookForm({ locale, dict }: { locale: string; dict: Dictionary }) {
  const [state, formAction, pending] = useActionState(addBookAction, initialActionState);

  return (
    <form action={formAction} className="grid gap-4">
      <input type="hidden" name="locale" value={locale} />

      {state.status === "error" && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
      {state.status === "success" && state.message ? <FormAlert tone="success">{state.message}</FormAlert> : null}

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="book-title-uz">{dict.owner.titleUz}</Label>
          <Input id="book-title-uz" name="titleUz" required maxLength={200} />
          <FieldError>{state.fieldErrors?.titleUz}</FieldError>
        </div>
        <div>
          <Label htmlFor="book-title-ru">{dict.owner.titleRu}</Label>
          <Input id="book-title-ru" name="titleRu" maxLength={200} />
        </div>
        <div>
          <Label htmlFor="book-title-en">{dict.owner.titleEn}</Label>
          <Input id="book-title-en" name="titleEn" maxLength={200} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="book-desc-uz">{dict.owner.descriptionUz}</Label>
          <Textarea id="book-desc-uz" name="descriptionUz" required minLength={10} maxLength={2000} />
          <FieldError>{state.fieldErrors?.descriptionUz}</FieldError>
        </div>
        <div>
          <Label htmlFor="book-desc-ru">{dict.owner.descriptionRu}</Label>
          <Textarea id="book-desc-ru" name="descriptionRu" maxLength={2000} />
        </div>
        <div>
          <Label htmlFor="book-desc-en">{dict.owner.descriptionEn}</Label>
          <Textarea id="book-desc-en" name="descriptionEn" maxLength={2000} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="book-grade">{dict.owner.grade}</Label>
          <Select id="book-grade" name="grade" defaultValue="5">
            {gradeNumbers.map((grade) => (
              <option key={grade} value={grade}>
                {grade}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="book-author" hint={dict.owner.optional}>
            {dict.owner.author}
          </Label>
          <Input id="book-author" name="author" maxLength={200} />
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-[13px] font-semibold text-ink">{dict.owner.languages}</legend>
        <div className="flex flex-wrap gap-4 text-[13px] text-ink/80">
          {(["uz", "ru", "en"] as const).map((language) => (
            <label key={language} className="inline-flex items-center gap-2">
              <input type="checkbox" name="languages" value={language} defaultChecked={language === "uz"} />
              {language.toUpperCase()}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <Label htmlFor="book-pdf" hint="PDF · 20 MB">
          {dict.owner.pdf}
        </Label>
        <input
          id="book-pdf"
          name="pdf"
          type="file"
          accept="application/pdf,.pdf"
          required
          className="block w-full rounded-2xl border border-line bg-surface px-4 py-3 text-sm text-ink file:mr-3 file:rounded-full file:border-0 file:bg-brand-soft file:px-4 file:py-1.5 file:text-[12px] file:font-semibold file:text-brand"
        />
        <FieldError>{state.fieldErrors?.pdf}</FieldError>
      </div>

      <Button type="submit" disabled={pending} size="lg" className="w-full sm:w-auto">
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
        {pending ? dict.owner.submitting : dict.owner.submit}
      </Button>
    </form>
  );
}
