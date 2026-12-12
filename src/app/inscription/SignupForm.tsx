"use client";

import { use, useActionState } from "react";
import { signup } from "@/app/actions/auth";
import { Field, FormMessage, SubmitButton } from "@/components/AuthShell";
import { AvatarPicker } from "@/components/AvatarPicker";

export function SignupForm({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = use(searchParams);
  const [state, action, pending] = useActionState(signup, undefined);
  const suite = typeof sp.suite === "string" ? sp.suite : "";

  return (
    <form action={action} className="space-y-4">
      {suite && <input type="hidden" name="suite" value={suite} />}
      <Field label="Pseudo" name="pseudo" required minLength={3} maxLength={20} autoComplete="nickname" placeholder="ex. CinéFan242" defaultValue={state?.fields?.pseudo} />
      <AvatarPicker defaultValue={state?.fields?.avatar} />
      <Field label="Adresse e-mail" name="email" type="email" required autoComplete="email" defaultValue={state?.fields?.email} />
      <Field label="Mot de passe" name="password" type="password" required minLength={8} autoComplete="new-password" placeholder="8 caractères minimum" />
      <FormMessage error={state?.error} />
      <SubmitButton pending={pending}>Créer mon compte</SubmitButton>
    </form>
  );
}
