import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { PROVIDERS, refreshPayment } from "@/lib/payments";
import { formatFcfa, getPlan, PERIODS } from "@/lib/plans";
import { prisma } from "@/lib/prisma";
import { PaymentStatus } from "./PaymentStatus";

export const metadata: Metadata = { title: "Paiement en cours" };

export default function PaymentPage({ params }: PageProps<"/abonnement/paiement/[id]">) {
  return (
    <div className="mx-auto max-w-lg px-4 pb-20 pt-28">
      <Suspense fallback={<div className="h-80 animate-pulse rounded-3xl bg-panel" />}>
        <Payment params={params} />
      </Suspense>
    </div>
  );
}

async function Payment({ params }: { params: PageProps<"/abonnement/paiement/[id]">["params"] }) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/connexion?suite=/abonnement/paiement/${id}`);
  const row = await prisma.payment.findFirst({ where: { id, userId: user.id } });
  if (!row) notFound();
  const payment = await refreshPayment(row);
  const plan = getPlan(payment.plan)!;
  const provider = PROVIDERS.find((p) => p.id === payment.provider)!;

  return (
    <PaymentStatus
      id={payment.id}
      initialStatus={payment.status}
      initialReason={payment.failureReason}
      summary={{
        reference: payment.reference,
        amount: formatFcfa(payment.amount),
        plan: plan.name,
        period: PERIODS[payment.period].label.toLowerCase(),
        duration: payment.period === "DAY" ? "24 heures" : `${PERIODS[payment.period].hours / 24} jours`,
        provider: provider.label,
        phone: payment.phone.replace(/^(\d{2})(\d{3})(\d{2})(\d{2})$/, "$1 $2 $3 $4"),
        retry: `/abonnement/paiement?formule=${payment.plan}&periode=${payment.period}`,
      }}
    />
  );
}
