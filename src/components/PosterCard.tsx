import Image from "next/image";
import Link from "next/link";
import { formatDuration, type Title } from "@/lib/catalog";

const episodeCount = (t: Title) => (t.seasons ?? []).reduce((n, s) => n + s.episodes.length, 0);

export function PosterCard({ t, progress }: { t: Title; progress?: number }) {
  return (
    <Link
      href={`/titre/${t.slug}`}
      className="group block w-full outline-none"
      title={t.title}
    >
      <div className="relative aspect-video overflow-hidden rounded-lg bg-panel ring-1 ring-white/5 transition duration-300 group-hover:scale-[1.03] group-hover:ring-accent/70 group-focus-visible:ring-2 group-focus-visible:ring-accent">
        <Image
          src={t.poster}
          alt={t.title}
          fill
          sizes="(max-width: 640px) 60vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        {t.kind === "serie" && (
          <span className="absolute left-2 top-2 rounded bg-accent px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">
            Série
          </span>
        )}
        <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[11px] font-medium text-white/90">
          {t.kind === "serie" ? `${episodeCount(t)} épisodes` : formatDuration(t.duration)}
        </span>
        {progress !== undefined && (
          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
            <div className="h-full bg-accent" style={{ width: `${Math.min(100, progress * 100)}%` }} />
          </div>
        )}
      </div>
      <div className="mt-2 px-0.5">
        <p className="truncate text-sm font-semibold text-white/90 group-hover:text-white">{t.title}</p>
        <p className="truncate text-xs text-white/50">
          {t.year} · {t.genres.slice(0, 2).join(", ")}
        </p>
      </div>
    </Link>
  );
}
