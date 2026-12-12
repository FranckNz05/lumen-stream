import { getAccess, getCurrentUser, welcomeOfferUntil } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

/** Etat personnel de l'utilisateur, lu par le navigateur (favoris, reprise, abonnement). */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ user: null }, { headers: { "Cache-Control": "private, no-store" } });

  const [access, welcomeUntil, favorites, progress] = await Promise.all([
    getAccess(user),
    welcomeOfferUntil(user),
    prisma.favorite.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, select: { slug: true } }),
    prisma.watchProgress.findMany({ where: { userId: user.id }, orderBy: { updatedAt: "desc" }, take: 100 }),
  ]);

  return Response.json(
    {
      user: { pseudo: user.pseudo, avatar: user.avatar },
      subscription: access.subscription && {
        plan: access.subscription.plan.id,
        planName: access.subscription.plan.name,
        maxQuality: access.subscription.plan.maxQuality,
        endsAt: access.subscription.endsAt,
      },
      deviceAllowed: access.deviceAllowed,
      deviceType: user.deviceType,
      welcomeOfferUntil: welcomeUntil,
      favorites: favorites.map((f) => f.slug),
      progress: progress.map((p) => ({
        slug: p.slug,
        episode: p.episode,
        time: p.time,
        duration: p.duration,
        updatedAt: p.updatedAt.getTime(),
      })),
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
