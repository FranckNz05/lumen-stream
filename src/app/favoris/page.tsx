"use client";

import Link from "next/link";
import { PosterCard } from "@/components/PosterCard";
import { catalog } from "@/data/catalog";
import { latestProgress, useMe } from "@/lib/library";

export default function FavoritesPage() {
  const me = useMe();

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-16 pt-24 sm:px-8">
      <h1 className="mb-6 text-3xl font-black">Mes favoris</h1>
      {me.status === "loading" ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="aspect-video animate-pulse rounded-lg bg-panel" />
          ))}
        </div>
      ) : me.status === "anonymous" ? (
        <Empty
          title="Connectez-vous pour retrouver vos favoris."
          hint="Vos films et séries favoris vous suivent sur tous vos appareils."
          href="/connexion?suite=/favoris"
          cta="Se connecter"
        />
      ) : me.favorites.length === 0 ? (
        <Empty
          title="Vous n'avez encore aucun favori."
          hint="Ajoutez des films et des séries avec le bouton ♥ sur leur fiche."
          href="/recherche"
          cta="Parcourir le catalogue"
        />
      ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
          {me.favorites
            .map((s) => catalog.find((t) => t.slug === s))
            .filter((t) => t !== undefined)
            .map((t) => {
              const p = latestProgress(me, t.slug);
              return <PosterCard key={t.slug} t={t} progress={p ? p.time / (p.duration || 1) : undefined} />;
            })}
        </div>
      )}
    </div>
  );
}

function Empty({ title, hint, href, cta }: { title: string; hint: string; href: string; cta: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-line py-20 text-center">
      <p className="text-white/70">{title}</p>
      <p className="mt-1 text-sm text-white/40">{hint}</p>
      <Link href={href} className="mt-6 inline-block rounded-full bg-accent px-5 py-2.5 font-semibold text-ink hover:bg-accent-strong">
        {cta}
      </Link>
    </div>
  );
}
