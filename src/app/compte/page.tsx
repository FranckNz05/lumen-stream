import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { revokeDevice } from "@/app/actions/auth";
import { Avatar } from "@/components/Avatar";
import { getAccess, getCurrentUser } from "@/lib/auth";
import { PROVIDERS } from "@/lib/payments";
import { DEVICE_TYPES, deviceTypesLabel, formatDate, formatDateTime, formatFcfa, getPlan, PERIODS } from "@/lib/plans";
import { prisma } from "@/lib/prisma";
import { PasswordForm, ProfileForm } from "./AccountForms";

export const metadata: Metadata = { title: "Mon compte" };

export default function AccountPage({ searchParams }: PageProps<"/compte">) {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-24 sm:px-8">
      <Suspense fallback={<div className="h-[60vh] animate-pulse rounded-3xl bg-panel" />}>
        <Account searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

const STATUS_LABEL = { PENDING: "En attente", SUCCEEDED: "Payé", FAILED: "Échoué" } as const;

async function Account({ searchParams }: { searchParams: PageProps<"/compte">["searchParams"] }) {
  const sp = await searchParams;
  const user = await getCurrentUser();
  if (!user) redirect("/connexion?suite=/compte");

  const [access, sessions, payments] = await Promise.all([
    getAccess(user),
    prisma.session.findMany({
      where: { userId: user.id, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: "asc" },
    }),
    prisma.payment.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 10 }),
  ]);
  const sub = access.subscription;
  const limit = sub?.plan.devices ?? 0;

  return (
    <div className="space-y-8">
      <header className="flex items-center gap-4">
        <Avatar id={user.avatar} size={72} />
        <div>
          <h1 className="text-3xl font-black">{user.pseudo}</h1>
          <p className="text-sm text-white/50">{user.email}</p>
        </div>
      </header>

      {sp.limite && access.denied === "DEVICE_LIMIT" && sub && (
        <p role="alert" className="rounded-2xl border border-amber-400/40 bg-amber-400/10 p-4 text-sm text-amber-100">
          Votre formule {sub.plan.name} autorise {limit} appareil{limit > 1 ? "s" : ""} et {sessions.length} sont
          connectés. Déconnectez un appareil ci-dessous pour regarder sur celui-ci, ou passez à une formule supérieure.
        </p>
      )}

      <Card title="Abonnement">
        {sub ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xl font-black">Formule {sub.plan.name}</p>
              <p className="text-sm text-white/60">
                {sub.plan.devices} appareil{sub.plan.devices > 1 ? "s" : ""} · {sub.plan.qualityLabel} ·{" "}
                {sub.period === "DAY" ? "offre de bienvenue 24 h" : `payée à la ${PERIODS[sub.period].short}`}
              </p>
              <p className="text-sm text-white/60">Sur : {deviceTypesLabel(sub.plan.deviceTypes)}</p>
              <p className="mt-1 text-sm">
                Accès jusqu&apos;au <strong>{sub.period === "DAY" ? formatDateTime(sub.endsAt) : formatDate(sub.endsAt)}</strong>
              </p>
            </div>
            <div className="flex gap-2">
              <Link href={sub.period === "DAY" ? "/abonnement" : `/abonnement/paiement?formule=${sub.plan.id}&periode=${sub.period}`} className="rounded-xl bg-accent px-4 py-2.5 font-bold text-ink hover:bg-accent-strong">
                Prolonger
              </Link>
              <Link href="/abonnement" className="rounded-xl bg-white/10 px-4 py-2.5 font-semibold hover:bg-white/20">
                Changer
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-white/70">Vous n&apos;avez pas d&apos;abonnement actif.</p>
            <Link href="/abonnement" className="rounded-xl bg-accent px-4 py-2.5 font-bold text-ink hover:bg-accent-strong">
              Voir les formules
            </Link>
          </div>
        )}
      </Card>

      <Card title="Profil">
        <ProfileForm pseudo={user.pseudo} avatar={user.avatar} />
      </Card>

      <section id="appareils" className="scroll-mt-24">
        <Card title={`Appareils connectés${sub ? ` (${sessions.length}/${limit})` : ""}`}>
          <ul className="divide-y divide-line">
            {sessions.map((s) => {
              const typeOk = sub ? sub.plan.deviceTypes.includes(s.deviceType) : true;
              const allowed = access.allowedSessionIds.includes(s.id);
              return (
                <li key={s.id} className="flex items-center justify-between gap-4 py-3">
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="grid size-10 place-items-center rounded-xl bg-ink text-xl">
                      {DEVICE_TYPES[s.deviceType].icon}
                    </span>
                    <div>
                    <p className="font-semibold">
                      {s.device}
                      <span className="ml-2 text-xs font-normal text-white/50">{DEVICE_TYPES[s.deviceType].label}</span>
                      {s.id === user.sessionId && <span className="ml-2 rounded bg-accent/20 px-1.5 py-0.5 text-xs text-accent">cet appareil</span>}
                      {sub && !typeOk && <span className="ml-2 rounded bg-red-500/20 px-1.5 py-0.5 text-xs text-red-200">non inclus dans la formule</span>}
                      {sub && typeOk && !allowed && <span className="ml-2 rounded bg-red-500/20 px-1.5 py-0.5 text-xs text-red-200">limite atteinte</span>}
                    </p>
                    <p className="text-xs text-white/50">
                      Connecté le {formatDate(s.createdAt)} · vu le {formatDate(s.lastSeenAt)}
                    </p>
                    </div>
                  </div>
                  <form action={revokeDevice}>
                    <input type="hidden" name="sessionId" value={s.id} />
                    <button className="rounded-lg border border-line px-3 py-1.5 text-sm hover:border-red-400 hover:text-red-200">
                      Déconnecter
                    </button>
                  </form>
                </li>
              );
            })}
          </ul>
        </Card>
      </section>

      <Card title="Historique des paiements">
        {payments.length === 0 ? (
          <p className="text-sm text-white/50">Aucun paiement pour le moment.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wider text-white/40">
                <tr>
                  <th className="py-2 pr-4">Date</th>
                  <th className="py-2 pr-4">Formule</th>
                  <th className="py-2 pr-4">Moyen</th>
                  <th className="py-2 pr-4">Montant</th>
                  <th className="py-2">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td className="py-2 pr-4 whitespace-nowrap">{formatDate(p.createdAt)}</td>
                    <td className="py-2 pr-4">
                      {getPlan(p.plan)?.name}, {PERIODS[p.period].short}
                    </td>
                    <td className="py-2 pr-4">{PROVIDERS.find((x) => x.id === p.provider)?.label}</td>
                    <td className="py-2 pr-4 whitespace-nowrap">{formatFcfa(p.amount)}</td>
                    <td className="py-2">
                      <span
                        className={
                          p.status === "SUCCEEDED" ? "text-emerald-300" : p.status === "FAILED" ? "text-red-300" : "text-amber-200"
                        }
                      >
                        {STATUS_LABEL[p.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card title="Mot de passe">
        <PasswordForm />
      </Card>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}
