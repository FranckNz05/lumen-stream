"use client";

import Link from "next/link";
import { formatClock, type Title } from "@/lib/catalog";
import { latestProgress, useMe } from "@/lib/library";

function epLabel(key: string) {
  const m = /^s(\d+)e(\d+)$/.exec(key);
  return m ? `S${m[1]} É${m[2]}` : "";
}

/** "Lecture", ou "Reprendre (S1 É2) à 12:34" quand une progression existe. */
export function PlayButton({ t }: { t: Title }) {
  const me = useMe();
  const p = latestProgress(me, t.slug);
  const firstEp = t.kind === "serie" ? "s1e1" : "";
  const ep = p ? p.episode : firstEp;
  const href = `/regarder/${t.slug}${ep ? `?e=${ep}` : ""}`;
  const label = p
    ? `Reprendre${p.episode ? ` ${epLabel(p.episode)}` : ""} à ${formatClock(p.time)}`
    : t.kind === "serie"
      ? "Regarder S1 É1"
      : "Lecture";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-ink transition hover:bg-accent-strong"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
        <path d="M7 4.5v15l13-7.5z" />
      </svg>
      {label}
    </Link>
  );
}
