"use client";

import Link from "next/link";
import { use, useState } from "react";
import { useMe } from "@/lib/library";
import {
  DEVICE_FAMILIES,
  DEVICE_TYPES,
  formatDate,
  formatDateTime,
  formatFcfa,
  getPlan,
  PERIODS,
  PLANS,
  WELCOME_OFFER,
  type DeviceType,
  type RegularPeriodId,
} from "@/lib/plans";

type SP = Record<string, string | string[] | undefined>;

export function PlanPicker({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = use(searchParams);
  const me = useMe();
  const [period, setPeriod] = useState<RegularPeriodId>(sp.periode === "WEEK" ? "WEEK" : "MONTH");
  const current = me.status === "ready" ? me.subscription : null;
  const blockedType = typeof sp.appareil === "string" && sp.appareil in DEVICE_TYPES ? (sp.appareil as DeviceType) : null;
  const welcomeUntil = me.status === "ready" ? me.welcomeOfferUntil : null;
  const welcomePlan = getPlan(WELCOME_OFFER.plan)!;

  const checkoutHref = (plan: string, p: string) => {
    const target = `/abonnement/paiement?formule=${plan}&periode=${p}`;
    return me.status === "ready" ? target : `/inscription?suite=${encodeURIComponent(target)}`;
  };

  return (
    <>
      {sp.bienvenue && me.status === "ready" && (
        <p className="mx-auto mt-6 max-w-xl rounded-xl bg-emerald-500/15 px-4 py-3 text-center text-sm text-emerald-200">
          Bienvenue {me.user.pseudo} ! Votre compte est créé. Choisissez une formule pour commencer à regarder.
        </p>
      )}
      {blockedType && current && (
        <p role="alert" className="mx-auto mt-6 max-w-xl rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-center text-sm text-amber-100">
          {DEVICE_TYPES[blockedType].icon} Votre formule <strong>{current.planName}</strong> ne permet pas de regarder sur{" "}
          {DEVICE_TYPES[blockedType].label.toLowerCase()}. Choisissez une formule qui l&apos;inclut ci-dessous.
        </p>
      )}
      {current && !blockedType && (
        <p className="mx-auto mt-6 max-w-xl rounded-xl border border-line bg-panel px-4 py-3 text-center text-sm">
          Formule actuelle : <strong>{current.planName}</strong>, jusqu&apos;au {formatDate(current.endsAt)}.
        </p>
      )}

      {/* Offre de bienvenue : seulement pour les nouveaux comptes, avant tout achat */}
      {welcomeUntil && (
        <div className="relative mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border border-accent bg-gradient-to-r from-accent/25 via-accent/10 to-panel p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Offre de bienvenue</p>
              <p className="mt-2 text-3xl font-black sm:text-4xl">
                {formatFcfa(WELCOME_OFFER.price)} <span className="text-xl font-bold text-white/70">les 24 heures</span>
              </p>
              <p className="mt-2 text-sm text-white/70">
                Tout le catalogue en {welcomePlan.qualityLabel}, sur téléphone ou ordinateur. Une seule fois, réservé aux
                nouveaux membres, jusqu&apos;au {formatDateTime(welcomeUntil)}.
              </p>
            </div>
            <Link
              href={checkoutHref(WELCOME_OFFER.plan, WELCOME_OFFER.period)}
              className="rounded-xl bg-accent px-6 py-3 font-bold text-ink hover:bg-accent-strong"
            >
              J&apos;en profite
            </Link>
          </div>
        </div>
      )}
      {me.status === "anonymous" && (
        <p className="mx-auto mt-8 max-w-xl rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-center text-sm">
          Nouveau ? <strong>24 heures pour {formatFcfa(WELCOME_OFFER.price)}</strong> à l&apos;inscription.{" "}
          <Link href="/inscription" className="font-semibold text-accent hover:underline">
            Créer un compte
          </Link>
        </p>
      )}

      <div className="mt-10 flex justify-center">
        <div role="radiogroup" aria-label="Période" className="inline-flex rounded-full border border-line bg-panel p-1">
          {(["WEEK", "MONTH"] as RegularPeriodId[]).map((p) => (
            <button
              key={p}
              role="radio"
              aria-checked={period === p}
              onClick={() => setPeriod(p)}
              className={`rounded-full px-6 py-2 text-sm font-semibold transition ${
                period === p ? "bg-accent text-ink" : "text-white/70 hover:text-white"
              }`}
            >
              {PERIODS[p].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((plan) => {
          const isCurrent = current?.plan === plan.id;
          const saving = Math.round((1 - plan.prices.MONTH / ((plan.prices.WEEK * 30) / 7)) * 100);
          const fixesBlock = blockedType ? plan.deviceTypes.includes(blockedType) : true;
          return (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-3xl border p-6 transition ${
                plan.highlight ? "border-accent bg-gradient-to-b from-accent/10 to-panel" : "border-line bg-panel"
              } ${blockedType && !fixesBlock ? "opacity-50" : ""}`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink">
                  Le plus choisi
                </span>
              )}
              <h2 className="text-2xl font-black">{plan.name}</h2>
              <p className="text-sm text-white/60">{plan.tagline}</p>
              <p className="mt-5">
                <span className="text-3xl font-black">{formatFcfa(plan.prices[period])}</span>
                <span className="text-white/50"> / {PERIODS[period].short}</span>
              </p>
              {period === "MONTH" && saving > 0 && (
                <p className="mt-1 text-xs font-semibold text-emerald-300">{saving} % moins cher qu&apos;à la semaine</p>
              )}

              <ul className="mt-5 space-y-2 rounded-2xl bg-ink/60 p-4 text-sm" aria-label="Appareils">
                {DEVICE_FAMILIES.map((f) => {
                  const ok = f.types.some((t) => plan.deviceTypes.includes(t));
                  return (
                    <li key={f.id} className={`flex items-center gap-2 ${ok ? "" : "text-white/30 line-through"}`}>
                      <span aria-hidden className={ok ? "" : "grayscale"}>
                        {f.icon}
                      </span>
                      {f.label}
                      <span className="sr-only">{ok ? " : inclus" : " : non inclus"}</span>
                    </li>
                  );
                })}
              </ul>

              <dl className="mt-4 flex-1 space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-white/50">Appareils en même temps</dt>
                  <dd className="font-bold">{plan.devices}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-white/50">Qualité</dt>
                  <dd className="font-bold">{plan.qualityLabel}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-white/50">Films et séries</dt>
                  <dd className="font-bold">Illimités</dd>
                </div>
              </dl>

              <Link
                href={checkoutHref(plan.id, period)}
                className={`mt-6 block rounded-xl py-3 text-center font-bold transition ${
                  plan.highlight ? "bg-accent text-ink hover:bg-accent-strong" : "bg-white/10 hover:bg-white/20"
                }`}
              >
                {isCurrent ? "Prolonger" : current ? "Passer à cette formule" : "Choisir"}
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}
