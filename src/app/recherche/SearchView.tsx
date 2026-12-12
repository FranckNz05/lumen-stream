"use client";

import { usePathname, useRouter } from "next/navigation";
import { use, useState } from "react";
import { PosterCard } from "@/components/PosterCard";
import { allGenres, search } from "@/lib/catalog";

type Params = Promise<Record<string, string | string[] | undefined>>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export function SearchView({ params }: { params: Params }) {
  const initial = use(params);
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(first(initial.q));
  const [genre, setGenre] = useState(first(initial.genre));

  const sync = (q: string, g: string) => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (g) sp.set("genre", g);
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const results = search(query, genre || undefined);
  const genres = allGenres();

  return (
    <>
      <div className="relative">
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-white/40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            sync(e.target.value, genre);
          }}
          placeholder="Titre, réalisateur, année…"
          aria-label="Rechercher dans le catalogue"
          className="h-12 w-full rounded-xl border border-line bg-panel pl-12 pr-4 text-base outline-none placeholder:text-white/30 focus:border-accent"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {["", ...genres].map((g) => (
          <button
            key={g || "tous"}
            onClick={() => {
              setGenre(g);
              sync(query, g);
            }}
            className={`rounded-full border px-3 py-1.5 text-sm transition ${
              genre === g
                ? "border-accent bg-accent text-ink font-semibold"
                : "border-line text-white/70 hover:border-white/40 hover:text-white"
            }`}
          >
            {g || "Tous"}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-white/50">
        {results.length} titre{results.length > 1 ? "s" : ""}
      </p>

      {results.length === 0 ? (
        <p className="py-20 text-center text-white/50">Aucun titre ne correspond à votre recherche.</p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
          {results.map((t) => (
            <PosterCard key={t.slug} t={t} />
          ))}
        </div>
      )}
    </>
  );
}
