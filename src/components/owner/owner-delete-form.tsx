"use client";

import { Trash2 } from "lucide-react";
import { deleteBookAction } from "@/lib/owner/actions";

export function OwnerDeleteForm({ locale, slug, label, confirmText }: { locale: string; slug: string; label: string; confirmText: string }) {
  return (
    <form
      action={deleteBookAction}
      onSubmit={(event) => {
        if (!window.confirm(confirmText)) event.preventDefault();
      }}
    >
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="slug" value={slug} />
      <button
        type="submit"
        className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 px-3 py-1.5 text-[12px] font-semibold text-red-600 transition hover:bg-red-500/10 dark:text-red-400"
      >
        <Trash2 className="h-3.5 w-3.5" />
        {label}
      </button>
    </form>
  );
}
