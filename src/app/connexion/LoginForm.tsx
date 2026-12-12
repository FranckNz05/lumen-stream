"use client";

import { use, useActionState } from "react";
import { login } from "@/app/actions/auth";
import { Field, FormMessage, SubmitButton } from "@/components/AuthShell";

export function LoginForm({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = use(searchParams);
  const [state, action, pending] = useActionState(login, undefined);
  const suite = typeof sp.suite === "string" ? sp.suite : "";

  return (
    <form action={action} className="space-y-4">
      {suite && <input type="hidden" name="suite" value={suite} />}
      <Field label="E-mail ou pseudo" name="identifiant" required autoComplete="username" defaultValue={state?.fields?.identifiant} />
      <Field label="Mot de passe" name="password" type="password" required autoComplete="current-password" />
      <FormMessage error={state?.error} />
      <SubmitButton pending={pending}>Se connecter</SubmitButton>
    </form>
  );
}
