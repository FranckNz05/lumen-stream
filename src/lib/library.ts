"use client";

import { useEffect, useSyncExternalStore } from "react";

// Etat personnel de l'utilisateur, charge depuis /api/me et garde en memoire
// dans le navigateur : compte, abonnement, favoris et reprise de lecture.
// Les pages du catalogue restent statiques ; seule cette partie est personnelle.

export type ProgressEntry = { slug: string; episode: string; time: number; duration: number; updatedAt: number };

export type Me =
  | { status: "loading" }
  | { status: "anonymous" }
  | {
      status: "ready";
      user: { pseudo: string; avatar: string };
      subscription: { plan: string; planName: string; maxQuality: number; endsAt: string } | null;
      deviceAllowed: boolean;
      deviceType: "PHONE" | "TABLET" | "COMPUTER" | "TV";
      welcomeOfferUntil: string | null;
      favorites: string[];
      progress: ProgressEntry[];
    };

let state: Me = { status: "loading" };
let inflight: Promise<void> | null = null;
const listeners = new Set<() => void>();

function emit(next: Me) {
  state = next;
  listeners.forEach((l) => l());
}

export function refreshMe(): Promise<void> {
  inflight ??= fetch("/api/me", { cache: "no-store" })
    .then((r) => r.json())
    .then((data) => emit(data.user ? { status: "ready", ...data } : { status: "anonymous" }))
    .catch(() => emit({ status: "anonymous" }))
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const LOADING: Me = { status: "loading" };

export function useMe(): Me {
  const me = useSyncExternalStore(subscribe, () => state, () => LOADING);
  useEffect(() => {
    if (state.status === "loading") refreshMe();
  }, []);
  return me;
}

/** Ajoute/retire un favori. Renvoie false si l'utilisateur n'est pas connecte. */
export async function toggleFavorite(slug: string): Promise<boolean> {
  if (state.status !== "ready") return false;
  const had = state.favorites.includes(slug);
  // Mise a jour immediate, corrigee si le serveur refuse.
  emit({ ...state, favorites: had ? state.favorites.filter((s) => s !== slug) : [slug, ...state.favorites] });
  const res = await fetch("/api/favorites", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slug }),
  });
  if (!res.ok) await refreshMe();
  return true;
}

export function saveProgress(slug: string, episode: string, time: number, duration: number, beacon = false) {
  if (!(duration > 0)) return;
  const body = JSON.stringify({ slug, episode, time, duration });
  if (beacon && navigator.sendBeacon) {
    navigator.sendBeacon("/api/progress", new Blob([body], { type: "application/json" }));
  } else {
    fetch("/api/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });
  }
  if (state.status === "ready") {
    const others = state.progress.filter((p) => !(p.slug === slug && p.episode === episode));
    const done = time / duration > 0.95;
    emit({
      ...state,
      progress: done ? others : [{ slug, episode, time, duration, updatedAt: Date.now() }, ...others],
    });
  }
}

/** Derniere progression d'un titre (n'importe quel episode pour une serie). */
export function latestProgress(me: Me, slug: string): ProgressEntry | undefined {
  if (me.status !== "ready") return undefined;
  return me.progress.filter((p) => p.slug === slug).sort((a, b) => b.updatedAt - a.updatedAt)[0];
}
