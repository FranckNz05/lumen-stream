"use client";

import { useActionState } from "react";
import { changePassword, updateProfile } from "@/app/actions/auth";
import { Field, FormMessage } from "@/components/AuthShell";
import { AvatarPicker } from "@/components/AvatarPicker";
import { refreshMe } from "@/lib/library";

function Save({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <button disabled={pending} className="rounded-xl bg-accent px-5 py-2.5 font-bold text-ink hover:bg-accent-strong disabled:opacity-60">
      {pending ? "Patientez…" : children}
    </button>
  );
}

export function ProfileForm({ pseudo, avatar }: { pseudo: string; avatar: string }) {
  const [state, action, pending] = useActionState(async (prev: Awaited<ReturnType<typeof updateProfile>>, form: FormData) => {
    const result = await updateProfile(prev, form);
    if (result?.ok) refreshMe();
    return result;
  }, undefined);
  return (
    <form action={action} className="grid gap-4 md:grid-cols-2">
      <div className="space-y-4">
        <Field label="Pseudo" name="pseudo" required minLength={3} maxLength={20} defaultValue={pseudo} />
        <FormMessage error={state?.error} ok={state?.ok} />
        <Save pending={pending}>Enregistrer</Save>
      </div>
      <AvatarPicker defaultValue={avatar} />
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, undefined);
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <Field label="Mot de passe actuel" name="current" type="password" required autoComplete="current-password" />
      <Field label="Nouveau mot de passe" name="next" type="password" required minLength={8} autoComplete="new-password" />
      <div className="space-y-3 sm:col-span-2">
        <FormMessage error={state?.error} ok={state?.ok} />
        <Save pending={pending}>Changer le mot de passe</Save>
      </div>
    </form>
  );
}
