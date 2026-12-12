import type { Metadata } from "next";
import { Suspense } from "react";
import { PlanPicker } from "./PlanPicker";

export const metadata: Metadata = { title: "Formules d'abonnement" };

export default function PlansPage({ searchParams }: PageProps<"/abonnement">) {
  return (
    <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_at_top,rgba(245,179,1,0.18),transparent_65%)]" />
      <div className="text-center">
        <h1 className="text-4xl font-black sm:text-5xl">Choisissez votre formule</h1>
        <p className="mx-auto mt-3 max-w-xl text-white/60">
          Films et séries en illimité, sans publicité. Payez à la semaine ou au mois avec Airtel Money ou MTN Mobile Money.
          Sans engagement.
        </p>
      </div>
      <Suspense>
        <PlanPicker searchParams={searchParams} />
      </Suspense>
      <div className="mx-auto mt-14 grid max-w-4xl gap-6 text-sm text-white/60 sm:grid-cols-3">
        <Faq q="Sans engagement ?" a="Oui. Votre accès dure 7 ou 30 jours selon la période choisie. Rien n'est prélevé automatiquement : vous renouvelez quand vous voulez." />
        <Faq q="Et la télévision ?" a="Regarder sur une TV (Smart TV, Android TV, Fire TV…) est inclus à partir de la formule Standard. Vos appareils se gèrent depuis « Mon compte »." />
        <Faq q="Changer de formule ?" a="À tout moment. Reprendre la même formule prolonge votre accès ; une autre formule démarre immédiatement." />
      </div>
    </div>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <div>
      <p className="mb-1 font-semibold text-white">{q}</p>
      <p>{a}</p>
    </div>
  );
}
