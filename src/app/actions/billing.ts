"use server";

import { redirect } from "next/navigation";
import { getCurrentUser, welcomeOfferUntil } from "@/lib/auth";
import { newReference, PROVIDERS, toNationalNumber } from "@/lib/payments";
import { getPlan, isPeriod, priceFor } from "@/lib/plans";
import { prisma } from "@/lib/prisma";
import type { FormState } from "./auth";

export async function startPayment(_prev: FormState, form: FormData): Promise<FormState> {
  const planId = String(form.get("plan") ?? "");
  const period = String(form.get("period") ?? "");
  const user = await getCurrentUser();
  if (!user) redirect(`/connexion?suite=${encodeURIComponent(`/abonnement/paiement?formule=${planId}&periode=${period}`)}`);

  const plan = getPlan(planId);
  // Le prix vient du serveur, jamais du formulaire.
  const amount = priceFor(planId, period);
  if (!plan || !isPeriod(period) || amount === undefined) {
    return { error: "Formule inconnue. Revenez à la liste des formules." };
  }
  if (period === "DAY" && !(await welcomeOfferUntil(user))) {
    return { error: "L'offre de bienvenue n'est plus disponible pour ce compte." };
  }

  const provider = PROVIDERS.find((p) => p.id === form.get("provider"));
  const rawPhone = String(form.get("phone") ?? "");
  const fields = { provider: String(form.get("provider") ?? ""), phone: rawPhone };
  if (!provider) return { error: "Choisissez Airtel Money ou MTN Mobile Money.", fields };

  const phone = toNationalNumber(rawPhone);
  if (!phone) return { error: "Numéro invalide. Exemple : 06 123 45 67.", fields };
  if (!provider.prefixes.some((p) => phone.startsWith(p))) {
    return { error: `Ce numéro n'est pas un numéro ${provider.label} (${provider.hint}).`, fields };
  }

  const payment = await prisma.payment.create({
    data: {
      reference: newReference(),
      userId: user.id,
      plan: plan.id,
      period,
      amount,
      provider: provider.id,
      phone,
    },
  });
  redirect(`/abonnement/paiement/${payment.id}`);
}
