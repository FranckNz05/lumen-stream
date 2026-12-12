import type { NextRequest } from "next/server";
import { media } from "@/data/media.server";
import { getAccess, getCurrentUser } from "@/lib/auth";

const FORWARDED = ["content-type", "content-length", "content-range", "accept-ranges", "last-modified", "etag"];

/**
 * Flux video reserve aux abonnes.
 *
 * Le navigateur ne connait jamais l'adresse du fichier : il lit
 * /api/stream?t=<titre>&e=<episode>&q=<qualite>, et le serveur verifie a
 * chaque requete la session, l'abonnement, l'appareil et la qualite autorisee
 * avant de relayer les octets (requetes Range comprises, pour pouvoir avancer
 * dans la video).
 */
export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return new Response("Connectez-vous pour regarder.", { status: 401 });
  const access = await getAccess(user);
  if (!access.subscription) return new Response("Abonnement requis.", { status: 402 });
  if (access.denied === "DEVICE_TYPE") return new Response("Type d'appareil non inclus dans la formule.", { status: 403 });
  if (!access.deviceAllowed) return new Response("Trop d'appareils connectés.", { status: 403 });

  const sp = req.nextUrl.searchParams;
  const slug = sp.get("t") ?? "";
  const episode = sp.get("e") ?? "";
  const sources = media[episode ? `${slug}/${episode}` : slug];
  if (!sources) return new Response("Vidéo introuvable.", { status: 404 });

  // La formule plafonne la qualite, quoi que demande le navigateur.
  const max = access.subscription.plan.maxQuality;
  const wanted = Number(sp.get("q")) || max;
  const allowed = sources.filter((s) => s.q <= max);
  const source =
    allowed.filter((s) => s.q <= wanted).at(-1) ?? allowed[0] ?? sources[0];

  const upstream = await fetch(source.src, {
    headers: {
      Range: req.headers.get("range") ?? "bytes=0-",
      "User-Agent": "LumenStream/0.1",
    },
    signal: req.signal,
  });
  if (!upstream.ok && upstream.status !== 206) {
    return new Response("Source vidéo indisponible.", { status: 502 });
  }

  const headers = new Headers({ "Cache-Control": "private, no-store" });
  for (const h of FORWARDED) {
    const v = upstream.headers.get(h);
    if (v) headers.set(h, v);
  }
  return new Response(upstream.body, { status: upstream.status, headers });
}
