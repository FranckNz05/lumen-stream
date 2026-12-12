"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { refreshMe } from "@/lib/library";

type Status = "PENDING" | "SUCCEEDED" | "FAILED";
type Summary = {
  reference: string;
  amount: string;
  plan: string;
  period: string;
  duration: string;
  provider: string;
  phone: string;
  retry: string;
};

export function PaymentStatus({
  id,
  initialStatus,
  initialReason,
  summary,
}: {
  id: string;
  initialStatus: Status;
  initialReason: string | null;
  summary: Summary;
}) {
  const [status, setStatus] = useState<Status>(initialStatus);
  const [reason, setReason] = useState(initialReason);

  useEffect(() => {
    if (status !== "PENDING") return;
    const timer = setInterval(async () => {
      const res = await fetch(`/api/paiements/${id}`, { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { status: Status; failureReason: string | null };
      if (data.status !== "PENDING") {
        setStatus(data.status);
        setReason(data.failureReason);
        if (data.status === "SUCCEEDED") refreshMe();
      }
    }, 2000);
    return () => clearInterval(timer);
  }, [id, status]);

  return (
    <div className="rounded-3xl border border-line bg-panel p-6 text-center sm:p-8">
      {status === "PENDING" && (
        <>
          <div className="mx-auto size-16 animate-spin rounded-full border-4 border-white/10 border-t-accent" />
          <h1 className="mt-6 text-2xl font-black">Confirmez sur votre téléphone</h1>
          <p className="mt-2 text-white/60">
            Une demande de {summary.amount} a été envoyée au {summary.phone} ({summary.provider}). Composez votre code
            PIN pour valider.
          </p>
        </>
      )}
      {status === "SUCCEEDED" && (
        <>
          <div className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-500/20 text-emerald-300">
            <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="m5 12 5 5 9-10" />
            </svg>
          </div>
          <h1 className="mt-6 text-2xl font-black">Paiement accepté</h1>
          <p className="mt-2 text-white/60">
            Votre formule {summary.plan} est active pour {summary.duration}. Bon film !
          </p>
          <Link href="/" className="mt-6 inline-block rounded-xl bg-accent px-6 py-3 font-bold text-ink hover:bg-accent-strong">
            Commencer à regarder
          </Link>
        </>
      )}
      {status === "FAILED" && (
        <>
          <div className="mx-auto grid size-16 place-items-center rounded-full bg-red-500/20 text-red-300">
            <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </div>
          <h1 className="mt-6 text-2xl font-black">Paiement refusé</h1>
          <p className="mt-2 text-white/60">{reason ?? "Le paiement n'a pas abouti."} Aucun montant n&apos;a été débité.</p>
          <Link href={summary.retry} className="mt-6 inline-block rounded-xl bg-accent px-6 py-3 font-bold text-ink hover:bg-accent-strong">
            Réessayer
          </Link>
        </>
      )}

      <dl className="mt-8 grid grid-cols-2 gap-y-2 border-t border-line pt-5 text-left text-sm">
        <dt className="text-white/50">Référence</dt>
        <dd className="text-right font-mono">{summary.reference}</dd>
        <dt className="text-white/50">Formule</dt>
        <dd className="text-right">
          {summary.plan}, {summary.period}
        </dd>
        <dt className="text-white/50">Montant</dt>
        <dd className="text-right font-semibold">{summary.amount}</dd>
      </dl>
    </div>
  );
}
