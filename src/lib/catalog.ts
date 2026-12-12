import { catalog, type Episode, type Title } from "@/data/catalog";

export type { Episode, Title };

export function getTitle(slug: string): Title | undefined {
  return catalog.find((t) => t.slug === slug);
}

/** Episode d'une serie a partir de sa cle "s1e2". */
export function getEpisode(t: Title, key: string): Episode | undefined {
  const m = /^s(\d+)e(\d+)$/.exec(key);
  if (!m) return undefined;
  return t.seasons?.find((s) => s.number === Number(m[1]))?.episodes.find((e) => e.number === Number(m[2]));
}

export function episodeKey(season: number, episode: number) {
  return `s${season}e${episode}`;
}

/** Episode suivant d'une serie, ou undefined a la fin. */
export function nextEpisode(t: Title, key: string): string | undefined {
  const all = (t.seasons ?? []).flatMap((s) => s.episodes.map((e) => episodeKey(s.number, e.number)));
  const i = all.indexOf(key);
  return i >= 0 ? all[i + 1] : undefined;
}

export function allGenres(): string[] {
  return [...new Set(catalog.flatMap((t) => t.genres))].sort((a, b) =>
    a.localeCompare(b, "fr"),
  );
}

export function byGenre(genre: string): Title[] {
  return catalog.filter((t) => t.genres.includes(genre));
}

/** Titres mis en avant dans le carrousel de l'accueil. */
export function featured(): Title[] {
  const slugs = ["sintel", "tears-of-steel", "caminandes", "nosferatu", "spring", "the-general"];
  return slugs.map((s) => getTitle(s)!).filter(Boolean);
}

export type Row = { title: string; items: Title[] };

export function homeRows(): Row[] {
  const blender = catalog.filter((t) => t.license.includes("Blender"));
  const classics = catalog.filter((t) => t.genres.includes("Classique"));
  const series = catalog.filter((t) => t.kind === "serie");
  return [
    { title: "Séries", items: series },
    { title: "Animation Blender", items: blender },
    { title: "Classiques du cinéma", items: classics },
    { title: "Frissons", items: byGenre("Horreur") },
    { title: "Pour rire", items: byGenre("Comédie") },
    { title: "Science-fiction", items: byGenre("Science-fiction") },
    { title: "Tout le catalogue", items: [...catalog].sort((a, b) => b.year - a.year) },
  ].filter((r) => r.items.length > 0);
}

export function similar(t: Title, limit = 8): Title[] {
  return catalog
    .filter((o) => o.slug !== t.slug)
    .map((o) => ({ o, score: o.genres.filter((g) => t.genres.includes(g)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.o);
}

function normalize(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function search(query: string, genre?: string): Title[] {
  const q = normalize(query.trim());
  return catalog.filter((t) => {
    if (genre && !t.genres.includes(genre)) return false;
    if (!q) return true;
    return [t.title, t.director, t.synopsis, String(t.year), ...t.genres].some((f) =>
      normalize(f).includes(q),
    );
  });
}

export function formatDuration(seconds: number): string {
  const m = Math.round(seconds / 60);
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`;
}

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
}
