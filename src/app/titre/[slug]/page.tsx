import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FavoriteButton } from "@/components/FavoriteButton";
import { PlayButton } from "@/components/PlayButton";
import { PosterCard } from "@/components/PosterCard";
import { Row } from "@/components/Row";
import { catalog } from "@/data/catalog";
import { episodeKey, formatDuration, getTitle, similar } from "@/lib/catalog";

export function generateStaticParams() {
  return catalog.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/titre/[slug]">): Promise<Metadata> {
  const t = getTitle((await params).slug);
  return t ? { title: t.title, description: t.synopsis } : {};
}

export default function TitlePage({ params }: PageProps<"/titre/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[70vh] animate-pulse bg-panel/40" />}>
      <TitleContent params={params} />
    </Suspense>
  );
}

async function TitleContent({ params }: { params: PageProps<"/titre/[slug]">["params"] }) {
  const t = getTitle((await params).slug);
  if (!t) notFound();
  const more = similar(t);
  const episodes = (t.seasons ?? []).reduce((n, s) => n + s.episodes.length, 0);

  return (
    <div className="pb-16">
      <section className="relative min-h-[70vh] overflow-hidden">
        <Image src={t.poster} alt="" fill preload fetchPriority="high" sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-[1600px] flex-col justify-end px-4 pb-12 pt-28 sm:px-8">
          <div className="max-w-2xl">
            {t.kind === "serie" && (
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">Série</p>
            )}
            <h1 className="text-4xl font-black sm:text-6xl">{t.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-white/70">
              <span>{t.year}</span>
              <span>·</span>
              <span>
                {t.kind === "serie"
                  ? `${t.seasons?.length ?? 1} saison · ${episodes} épisodes`
                  : formatDuration(t.duration)}
              </span>
              <span>·</span>
              <span>Jusqu&apos;à {Math.max(...t.qualities)}p</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {t.genres.map((g) => (
                <Link
                  key={g}
                  href={`/recherche?genre=${encodeURIComponent(g)}`}
                  className="rounded-full border border-white/20 px-3 py-1 text-xs hover:border-accent hover:text-accent"
                >
                  {g}
                </Link>
              ))}
            </div>
            <p className="mt-5 text-lg text-white/85">{t.synopsis}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <PlayButton t={t} />
              <FavoriteButton slug={t.slug} />
            </div>
            <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
              <dt className="text-white/50">Réalisation</dt>
              <dd>{t.director}</dd>
              <dt className="text-white/50">Licence</dt>
              <dd>{t.license}</dd>
              <dt className="text-white/50">Source</dt>
              <dd>
                <a href={t.sourcePage} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                  Wikimedia Commons
                </a>
              </dd>
            </dl>
          </div>
        </div>
      </section>

      {t.seasons?.map((season) => (
        <section key={season.number} className="mx-auto max-w-[1600px] px-4 sm:px-8">
          <h2 className="mb-4 text-xl font-bold">Saison {season.number}</h2>
          <ol className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel/60">
            {season.episodes.map((e) => (
              <li key={e.number}>
                <Link
                  href={`/regarder/${t.slug}?e=${episodeKey(season.number, e.number)}`}
                  className="group flex items-center gap-4 p-3 transition hover:bg-white/5 sm:p-4"
                >
                  <span className="hidden w-6 text-center text-2xl font-black text-white/30 sm:block">{e.number}</span>
                  <div className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-lg bg-ink sm:w-44">
                    <Image src={e.poster} alt="" fill sizes="176px" className="object-cover" />
                    <span className="absolute inset-0 grid place-items-center bg-black/40 opacity-0 transition group-hover:opacity-100">
                      <svg viewBox="0 0 24 24" className="size-8 text-white" fill="currentColor">
                        <path d="M7 4.5v15l13-7.5z" />
                      </svg>
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="truncate font-semibold">
                        <span className="sm:hidden">{e.number}. </span>
                        {e.title}
                      </p>
                      <span className="shrink-0 text-xs text-white/50">{formatDuration(e.duration)}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-white/60">{e.synopsis}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}

      {more.length > 0 && (
        <div className="mt-10">
          <Row title="Titres similaires">
            {more.map((o) => (
              <PosterCard key={o.slug} t={o} />
            ))}
          </Row>
        </div>
      )}
    </div>
  );
}
