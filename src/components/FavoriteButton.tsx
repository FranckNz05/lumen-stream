"use client";

import { usePathname, useRouter } from "next/navigation";
import { toggleFavorite, useMe } from "@/lib/library";

export function FavoriteButton({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const me = useMe();
  const router = useRouter();
  const pathname = usePathname();
  const isFav = me.status === "ready" && me.favorites.includes(slug);

  const onClick = async () => {
    if (me.status === "loading") return;
    if (!(await toggleFavorite(slug))) router.push(`/connexion?suite=${encodeURIComponent(pathname)}`);
  };

  return (
    <button
      onClick={onClick}
      aria-pressed={isFav}
      aria-label={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
      title={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
      className={`inline-flex items-center gap-2 rounded-full border font-semibold transition ${
        compact ? "size-11 justify-center" : "px-5 py-3"
      } ${
        isFav ? "border-accent bg-accent/15 text-accent" : "border-white/30 bg-white/10 text-white hover:bg-white/20"
      }`}
    >
      <svg viewBox="0 0 24 24" className="size-5" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
        <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.6 4.5 7.1 4.5c2 0 3.6 1.1 4.9 2.9 1.3-1.8 2.9-2.9 4.9-2.9 3.5 0 5.7 3.5 4.4 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" />
      </svg>
      {!compact && (isFav ? "Dans mes favoris" : "Favoris")}
    </button>
  );
}
