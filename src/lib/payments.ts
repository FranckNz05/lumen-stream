import "server-only";
import { randomBytes } from "node:crypto";
import type { Payment } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { PERIODS } from "@/lib/plans";

/**
 * Paiement mobile money (Airtel Money, MTN MoMo).
 *
 * Seule la passerelle de simulation est branchee pour l'instant
 * (PAYMENT_SIMULATION="true"). Elle reproduit le rythme d'un vrai paiement :
 * la demande part, le client confirme sur son telephone, puis la transaction
 * aboutit. Le dernier chiffre du numero choisit le scenario :
 *
 *   ...0  solde insuffisant
 *   ...1  code PIN incorrect
 *   ...2  le client ne confirme pas, la demande expire
 *   autre paiement accepte
 *
 * Pour brancher les vraies API, reprendre les passerelles Airtel et MTN de
 * Culture Parc (src/lib/payments) et appeler activateSubscription() depuis
 * leurs webhooks.
 */

const CONFIRMATION_DELAY_MS = 6000;
const EXPIRY_DELAY_MS = 20_000;

export function isSimulationEnabled() {
  return process.env.PAYMENT_SIMULATION === "true";
}

export const PROVIDERS = [
  { id: "AIRTEL_MONEY" as const, label: "Airtel Money", prefixes: ["04", "05"], hint: "Numéros 04 et 05" },
  { id: "MTN_MOMO" as const, label: "MTN Mobile Money", prefixes: ["06"], hint: "Numéros 06" },
];

/** Ramene une saisie au numero congolais a 9 chiffres (0 initial compris), ou null. */
export function toNationalNumber(input: string): string | null {
  let d = input.replace(/\D+/g, "");
  if (d.startsWith("00242")) d = d.slice(5);
  else if (d.startsWith("242") && d.length === 12) d = d.slice(3);
  return /^0\d{8}$/.test(d) ? d : null;
}

export function newReference(): string {
  return "LUM-" + randomBytes(5).toString("hex").toUpperCase();
}

/**
 * Fait avancer un paiement simule en fonction du temps ecoule. Sans etat en
 * memoire : tout est deduit du paiement enregistre (numero et date).
 */
export async function refreshPayment(payment: Payment): Promise<Payment> {
  if (payment.status !== "PENDING" || !isSimulationEnabled()) return payment;
  const elapsed = Date.now() - payment.createdAt.getTime();
  const last = payment.phone.slice(-1);

  if (last === "2") {
    if (elapsed < EXPIRY_DELAY_MS) return payment;
    return fail(payment, "Vous n'avez pas confirmé le paiement sur votre téléphone à temps.");
  }
  if (elapsed < CONFIRMATION_DELAY_MS) return payment;
  if (last === "0") return fail(payment, "Solde insuffisant sur votre compte mobile money.");
  if (last === "1") return fail(payment, "Code PIN incorrect. Le paiement a été refusé.");
  return activateSubscription(payment);
}

async function fail(payment: Payment, reason: string) {
  return prisma.payment.update({
    where: { id: payment.id, status: "PENDING" },
    data: { status: "FAILED", failureReason: reason, completedAt: new Date() },
  });
}

/**
 * Paiement accepte : active l'abonnement.
 * - Meme formule deja active : on prolonge a partir de sa date de fin.
 * - Autre formule : la nouvelle demarre tout de suite et remplace l'ancienne.
 */
export async function activateSubscription(payment: Payment): Promise<Payment> {
  return prisma.$transaction(async (tx) => {
    // L'offre de bienvenue ne sert qu'une fois, meme si deux paiements partent en parallele.
    if (payment.period === "DAY") {
      const used = await tx.payment.count({ where: { userId: payment.userId, status: "SUCCEEDED" } });
      if (used > 0) {
        await tx.payment.updateMany({
          where: { id: payment.id, status: "PENDING" },
          data: { status: "FAILED", failureReason: "L'offre de bienvenue a déjà été utilisée.", completedAt: new Date() },
        });
        return tx.payment.findUniqueOrThrow({ where: { id: payment.id } });
      }
    }
    // Verrou logique : un seul passage de PENDING a SUCCEEDED.
    const claimed = await tx.payment.updateMany({
      where: { id: payment.id, status: "PENDING" },
      data: { status: "SUCCEEDED", completedAt: new Date() },
    });
    if (claimed.count === 0) return tx.payment.findUniqueOrThrow({ where: { id: payment.id } });

    const now = new Date();
    const duration = PERIODS[payment.period].hours * 3_600_000;
    const current = await tx.subscription.findFirst({
      where: { userId: payment.userId, status: "ACTIVE", endsAt: { gt: now } },
      orderBy: { endsAt: "desc" },
    });

    let subscriptionId: string;
    if (current && current.plan === payment.plan) {
      const updated = await tx.subscription.update({
        where: { id: current.id },
        data: { endsAt: new Date(current.endsAt.getTime() + duration), period: payment.period },
      });
      subscriptionId = updated.id;
    } else {
      if (current) await tx.subscription.update({ where: { id: current.id }, data: { status: "CANCELED", endsAt: now } });
      const created = await tx.subscription.create({
        data: {
          userId: payment.userId,
          plan: payment.plan,
          period: payment.period,
          startsAt: now,
          endsAt: new Date(now.getTime() + duration),
        },
      });
      subscriptionId = created.id;
    }
    return tx.payment.update({ where: { id: payment.id }, data: { subscriptionId } });
  });
}
