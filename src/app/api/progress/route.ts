import { getCurrentUser } from "@/lib/auth";
import { getTitle } from "@/lib/catalog";
import { prisma } from "@/lib/prisma";

/** Enregistre la position de lecture (appele regulierement par le lecteur). */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return new Response(null, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as {
    slug?: string;
    episode?: string;
    time?: number;
    duration?: number;
  };
  const { slug, time, duration } = body;
  const episode = body.episode ?? "";
  if (!slug || !getTitle(slug) || !/^(s\d+e\d+)?$/.test(episode)) return new Response(null, { status: 400 });
  if (typeof time !== "number" || typeof duration !== "number" || !(duration > 0) || time < 0) {
    return new Response(null, { status: 400 });
  }

  const key = { userId_slug_episode: { userId: user.id, slug, episode } };
  // Termine (ou presque) : on retire le titre de "Reprendre la lecture".
  if (time / duration > 0.95) {
    await prisma.watchProgress.deleteMany({ where: { userId: user.id, slug, episode } });
  } else if (time > 5) {
    await prisma.watchProgress.upsert({
      where: key,
      create: { userId: user.id, slug, episode, time, duration },
      update: { time, duration },
    });
  }
  return new Response(null, { status: 204 });
}
