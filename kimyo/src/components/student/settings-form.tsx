"use client";

import { useActionState } from "react";
import { BellRing, Loader2, Save } from "lucide-react";
import { updateSettingsAction } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/auth/types";
import { FormAlert } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function SettingsForm({
  locale,
  dict,
  prefs,
}: {
  locale: string;
  dict: Dictionary;
  prefs: { lessons: boolean; quizzes: boolean; news: boolean };
}) {
  const [state, formAction, pending] = useActionState(updateSettingsAction, initialActionState);

  const rows = [
    { name: "notifyLessons", label: dict.settings.notifyLessons, checked: prefs.lessons },
    { name: "notifyQuizzes", label: dict.settings.notifyQuizzes, checked: prefs.quizzes },
    { name: "notifyNews", label: dict.settings.notifyNews, checked: prefs.news },
  ];

  return (
    <form action={formAction} className="surface-card p-6">
      <input type="hidden" name="locale" value={locale} />
      <h2 className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
        <BellRing className="h-4 w-4 text-brand" />
        {dict.settings.notificationsTitle}
      </h2>
      <p className="mt-1 text-[12px] text-muted">{dict.settings.notificationsText}</p>

      {state.status === "error" && state.message ? (
        <div className="mt-4">
          <FormAlert tone="error">{state.message}</FormAlert>
        </div>
      ) : null}
      {state.status === "success" && state.message ? (
        <div className="mt-4">
          <FormAlert tone="success">{state.message}</FormAlert>
        </div>
      ) : null}

      <div className="mt-4 divide-y divide-line rounded-2xl border border-line">
        {rows.map((row) => (
          <label key={row.name} className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3.5">
            <span className="text-[12.5px] font-medium text-ink/85">{row.label}</span>
            <input
              type="checkbox"
              name={row.name}
              defaultChecked={row.checked}
              className="h-4 w-4 rounded border-line text-emerald-600 accent-emerald-600"
            />
          </label>
        ))}
      </div>

      <Button type="submit" disabled={pending} size="sm" className="mt-4">
        {pending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
        {pending ? dict.common.saving : dict.settings.savePreferences}
      </Button>
    </form>
  );
}
