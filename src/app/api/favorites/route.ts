import { getCurrentUser } from "@/lib/auth";
import { getTitle } from "@/lib/catalog";
import { prisma } from "@/lib/prisma";

/** Ajoute ou retire un titre des favoris. */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Connectez-vous." }, { status: 401 });
  const { slug } = (await req.json().catch(() => ({}))) as { slug?: string };
  if (!slug || !getTitle(slug)) return Response.json({ error: "Titre inconnu." }, { status: 400 });

  const key = { userId_slug: { userId: user.id, slug } };
  const existing = await prisma.favorite.findUnique({ where: key });
  if (existing) await prisma.favorite.delete({ where: key });
  else await prisma.favorite.create({ data: { userId: user.id, slug } });
  return Response.json({ favorite: !existing });
}
