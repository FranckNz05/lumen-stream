"use client";

import { useActionState, useState } from "react";
import { startPayment } from "@/app/actions/billing";
import { Field, FormMessage, SubmitButton } from "@/components/AuthShell";

type Provider = { id: string; label: string; hint: string };

const COLORS: Record<string, string> = { AIRTEL_MONEY: "#e40000", MTN_MOMO: "#ffcb05" };

export function CheckoutForm({ plan, period, providers }: { plan: string; period: string; providers: Provider[] }) {
  const [state, action, pending] = useActionState(startPayment, undefined);
  const [provider, setProvider] = useState(state?.fields?.provider ?? providers[0].id);

  return (
    <form action={action} className="mt-6 space-y-4">
      <input type="hidden" name="plan" value={plan} />
      <input type="hidden" name="period" value={period} />
      <fieldset>
        <legend className="mb-2 text-sm text-white/70">Moyen de paiement</legend>
        <div className="grid grid-cols-2 gap-3">
          {providers.map((p) => (
            <label
              key={p.id}
              className={`cursor-pointer rounded-xl border p-3 transition ${
                provider === p.id ? "border-accent bg-accent/10" : "border-line hover:border-white/30"
              }`}
            >
              <input
                type="radio"
                name="provider"
                value={p.id}
                checked={provider === p.id}
                onChange={() => setProvider(p.id)}
                className="sr-only"
              />
              <span className="flex items-center gap-2 font-semibold">
                <span className="size-3 rounded-full" style={{ background: COLORS[p.id] }} />
                {p.label}
              </span>
              <span className="mt-0.5 block text-xs text-white/50">{p.hint}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <Field
        label="Numéro de téléphone"
        name="phone"
        type="tel"
        inputMode="tel"
        required
        autoComplete="tel-national"
        placeholder="06 123 45 67"
        defaultValue={state?.fields?.phone}
      />
      <FormMessage error={state?.error} />
      <SubmitButton pending={pending}>Payer</SubmitButton>
      <p className="text-center text-xs text-white/40">Vous recevrez une demande de confirmation sur votre téléphone.</p>
    </form>
  );
}
