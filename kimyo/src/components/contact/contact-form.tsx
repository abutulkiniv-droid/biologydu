"use client";

import { useActionState } from "react";
import { Loader2, Send } from "lucide-react";
import { contactAction } from "@/lib/auth/actions";
import { initialActionState } from "@/lib/auth/types";
import { FormAlert, Input, Label, Textarea } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function ContactForm({
  locale,
  dict,
  signedInEmail,
}: {
  locale: string;
  dict: Dictionary;
  signedInEmail: string;
}) {
  const [state, formAction, pending] = useActionState(contactAction, initialActionState);

  return (
    <form action={formAction} className="surface-card flex flex-col gap-4 p-6 sm:p-7">
      <input type="hidden" name="locale" value={locale} />

      {state.status === "error" && state.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
      {state.status === "success" && state.message ? <FormAlert tone="success">{state.message}</FormAlert> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">{dict.contact.name}</Label>
          <Input id="contact-name" name="name" required minLength={2} autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="contact-email">{dict.contact.email}</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={signedInEmail}
            placeholder={dict.auth.emailPlaceholder}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="contact-message">{dict.contact.message}</Label>
        <Textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={4000}
          placeholder={dict.contact.messagePlaceholder}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11.5px] text-muted">{dict.contact.note}</p>
        <Button type="submit" disabled={pending} size="md">
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          {pending ? dict.contact.sending : dict.contact.send}
        </Button>
      </div>
    </form>
  );
}
