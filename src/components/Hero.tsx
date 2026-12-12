"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatDuration, type Title } from "@/lib/catalog";
import { PlayButton } from "./PlayButton";
import { FavoriteButton } from "./FavoriteButton";

const INTERVAL = 8000;

export function Hero({ items }: { items: Title[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % items.length), INTERVAL);
    return () => clearTimeout(id);
  }, [index, paused, items.length]);

  const t = items[index];

  return (
    <section
      className="relative h-[78vh] min-h-[520px] w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carrousel"
    >
      {items.map((it, i) => (
        <Image
          key={it.slug}
          src={it.poster}
          alt=""
          fill
          loading="eager"
          fetchPriority={i === 0 ? "high" : "low"}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-black/30" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-4 pb-20 sm:px-8">
        <div key={t.slug} className="max-w-xl animate-[fadeIn_.6s_ease]">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-accent">À la une</p>
          <h1 className="text-4xl font-black leading-tight sm:text-6xl">{t.title}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-white/70">
            <span>{t.year}</span>
            <span>·</span>
            <span>{t.kind === "serie" ? "Série" : formatDuration(t.duration)}</span>
            {t.genres.map((g) => (
              <span key={g} className="rounded border border-white/20 px-2 py-0.5 text-xs">
                {g}
              </span>
            ))}
          </div>
          <p className="mt-4 line-clamp-3 text-base text-white/80 sm:text-lg">{t.synopsis}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <PlayButton t={t} />
            <Link
              href={`/titre/${t.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 font-semibold hover:bg-white/20"
            >
              Plus d&apos;infos
            </Link>
            <FavoriteButton slug={t.slug} compact />
          </div>
        </div>

        <div className="mt-8 flex gap-2" role="tablist" aria-label="Titres à la une">
          {items.map((it, i) => (
            <button
              key={it.slug}
              role="tab"
              aria-selected={i === index}
              aria-label={it.title}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-10 bg-accent" : "w-5 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
