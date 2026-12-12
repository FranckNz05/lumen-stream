import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser, welcomeOfferUntil } from "@/lib/auth";
import { isSimulationEnabled, PROVIDERS } from "@/lib/payments";
import { deviceTypesLabel, formatFcfa, getPlan, isPeriod, PERIODS, priceFor } from "@/lib/plans";
import { CheckoutForm } from "./CheckoutForm";

export const metadata: Metadata = { title: "Paiement" };

export default function CheckoutPage({ searchParams }: PageProps<"/abonnement/paiement">) {
  return (
    <div className="mx-auto max-w-lg px-4 pb-20 pt-28">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-panel" />}>
        <Checkout searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Checkout({ searchParams }: { searchParams: PageProps<"/abonnement/paiement">["searchParams"] }) {
  const sp = await searchParams;
  const planId = typeof sp.formule === "string" ? sp.formule : "";
  const period = typeof sp.periode === "string" ? sp.periode : "";
  const plan = getPlan(planId);
  const price = priceFor(planId, period);
  if (!plan || !isPeriod(period) || price === undefined) redirect("/abonnement");

  const user = await getCurrentUser();
  if (!user) redirect(`/connexion?suite=${encodeURIComponent(`/abonnement/paiement?formule=${planId}&periode=${period}`)}`);
  const welcome = period === "DAY";
  if (welcome && !(await welcomeOfferUntil(user))) redirect("/abonnement");

  return (
    <div className="rounded-3xl border border-line bg-panel p-6 sm:p-8">
      <Link href={`/abonnement?periode=${period}`} className="text-sm text-white/50 hover:text-white">
        ← Voir les formules
      </Link>
      <h1 className="mt-3 text-2xl font-black">Paiement</h1>

      <div className="mt-5 rounded-2xl bg-ink/60 p-4">
        <div className="flex items-baseline justify-between">
          <p className="font-bold">{welcome ? "Offre de bienvenue" : `Formule ${plan.name}`}</p>
          <p className="text-xl font-black">{formatFcfa(price)}</p>
        </div>
        <p className="mt-1 text-sm text-white/60">
          {welcome ? "24 heures" : `${PERIODS[period].hours / 24} jours`} d&apos;accès · {plan.devices} appareil
          {plan.devices > 1 ? "s" : ""} · {plan.qualityLabel}
        </p>
        <p className="mt-1 text-sm text-white/60">Sur : {deviceTypesLabel(plan.deviceTypes)}
        </p>
      </div>

      <CheckoutForm plan={plan.id} period={period} providers={PROVIDERS.map(({ id, label, hint }) => ({ id, label, hint }))} />

      {isSimulationEnabled() && (
        <p className="mt-6 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-xs text-amber-100">
          <strong>Mode démonstration :</strong> aucun argent ne circule. Le dernier chiffre du numéro choisit le résultat :
          0 = solde insuffisant, 1 = code PIN incorrect, 2 = pas de confirmation, autre = paiement accepté.
        </p>
      )}
    </div>
  );
}
