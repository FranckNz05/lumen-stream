import { getCurrentUser } from "@/lib/auth";
import { refreshPayment } from "@/lib/payments";
import { prisma } from "@/lib/prisma";

/** Suivi d'un paiement en cours (interroge toutes les 2 s par la page d'attente). */
export async function GET(_req: Request, ctx: RouteContext<"/api/paiements/[id]">) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Connectez-vous." }, { status: 401 });
  const { id } = await ctx.params;
  const payment = await prisma.payment.findFirst({ where: { id, userId: user.id } });
  if (!payment) return Response.json({ error: "Paiement introuvable." }, { status: 404 });
  const p = await refreshPayment(payment);
  return Response.json(
    { status: p.status, failureReason: p.failureReason },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
