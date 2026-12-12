"use client";

import { catalog } from "@/data/catalog";
import { useMe } from "@/lib/library";
import { PosterCard } from "./PosterCard";
import { Row } from "./Row";

export function ContinueRow() {
  const me = useMe();
  if (me.status !== "ready") return null;

  // Une seule carte par titre : l'episode regarde le plus recemment.
  const seen = new Set<string>();
  const items = [...me.progress]
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .filter((p) => !seen.has(p.slug) && seen.add(p.slug))
    .map((p) => ({ t: catalog.find((c) => c.slug === p.slug), ratio: p.time / (p.duration || 1) }))
    .filter((x) => x.t);

  if (items.length === 0) return null;

  return (
    <Row title={`Reprendre la lecture, ${me.user.pseudo}`}>
      {items.map(({ t, ratio }) => (
        <PosterCard key={t!.slug} t={t!} progress={ratio} />
      ))}
    </Row>
  );
}
