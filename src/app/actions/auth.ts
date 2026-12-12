"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createSession, destroySession, getCurrentUser, hashPassword, verifyPassword } from "@/lib/auth";
import { AVATARS } from "@/lib/avatars";
import { prisma } from "@/lib/prisma";

export type FormState = { error?: string; ok?: string; fields?: Record<string, string> } | undefined;

/** N'accepte que les redirections internes, pour eviter les redirections ouvertes. */
function safeNext(value: FormDataEntryValue | null, fallback: string): string {
  const v = typeof value === "string" ? value : "";
  return v.startsWith("/") && !v.startsWith("//") ? v : fallback;
}

const pseudoSchema = z
  .string()
  .trim()
  .min(3, "Le pseudo doit faire au moins 3 caractères.")
  .max(20, "Le pseudo doit faire au plus 20 caractères.")
  .regex(/^[\p{L}\p{N}_.-]+$/u, "Le pseudo ne peut contenir que des lettres, chiffres, « _ », « . » et « - ».");

const avatarSchema = z.enum(AVATARS.map((a) => a.id) as [string, ...string[]], {
  message: "Choisissez un avatar.",
});

const signupSchema = z.object({
  email: z.string().trim().toLowerCase().email("Adresse e-mail invalide."),
  pseudo: pseudoSchema,
  avatar: avatarSchema,
  password: z.string().min(8, "Le mot de passe doit faire au moins 8 caractères.").max(200),
});

export async function signup(_prev: FormState, form: FormData): Promise<FormState> {
  const fields = {
    email: String(form.get("email") ?? ""),
    pseudo: String(form.get("pseudo") ?? ""),
    avatar: String(form.get("avatar") ?? ""),
  };
  const parsed = signupSchema.safeParse({ ...fields, password: form.get("password") });
  if (!parsed.success) return { error: parsed.error.issues[0].message, fields };
  const { email, pseudo, avatar, password } = parsed.data;

  const taken = await prisma.user.findFirst({
    where: { OR: [{ email }, { pseudo: { equals: pseudo, mode: "insensitive" } }] },
    select: { email: true },
  });
  if (taken) {
    return {
      error: taken.email === email ? "Un compte existe déjà avec cette adresse e-mail." : "Ce pseudo est déjà pris.",
      fields,
    };
  }

  const user = await prisma.user.create({
    data: { email, pseudo, avatar, passwordHash: await hashPassword(password) },
  });
  await createSession(user.id);
  redirect(safeNext(form.get("suite"), "/abonnement?bienvenue=1"));
}

export async function login(_prev: FormState, form: FormData): Promise<FormState> {
  const identifier = String(form.get("identifiant") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const fields = { identifiant: identifier };
  if (!identifier || !password) return { error: "Renseignez votre e-mail (ou pseudo) et votre mot de passe.", fields };

  const user = await prisma.user.findFirst({
    where: identifier.includes("@")
      ? { email: identifier.toLowerCase() }
      : { pseudo: { equals: identifier, mode: "insensitive" } },
  });
  // Meme message dans les deux cas : on ne revele pas quels comptes existent.
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { error: "Identifiant ou mot de passe incorrect.", fields };
  }
  await createSession(user.id);
  redirect(safeNext(form.get("suite"), "/"));
}

export async function logout() {
  await destroySession();
  redirect("/");
}

export async function updateProfile(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion?suite=/compte");
  const parsed = z.object({ pseudo: pseudoSchema, avatar: avatarSchema }).safeParse({
    pseudo: form.get("pseudo"),
    avatar: form.get("avatar"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { pseudo, avatar } = parsed.data;

  const taken = await prisma.user.findFirst({
    where: { pseudo: { equals: pseudo, mode: "insensitive" }, NOT: { id: user.id } },
    select: { id: true },
  });
  if (taken) return { error: "Ce pseudo est déjà pris." };

  await prisma.user.update({ where: { id: user.id }, data: { pseudo, avatar } });
  return { ok: "Profil mis à jour." };
}

export async function changePassword(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion?suite=/compte");
  const current = String(form.get("current") ?? "");
  const next = String(form.get("next") ?? "");
  if (next.length < 8) return { error: "Le nouveau mot de passe doit faire au moins 8 caractères." };
  const row = await prisma.user.findUniqueOrThrow({ where: { id: user.id } });
  if (!(await verifyPassword(current, row.passwordHash))) return { error: "Mot de passe actuel incorrect." };
  await prisma.$transaction([
    prisma.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(next) } }),
    // Par securite, on deconnecte tous les autres appareils.
    prisma.session.deleteMany({ where: { userId: user.id, NOT: { id: user.sessionId } } }),
  ]);
  return { ok: "Mot de passe modifié. Vos autres appareils ont été déconnectés." };
}

/** Deconnecte un appareil du compte (ou celui-ci). */
export async function revokeDevice(form: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion");
  const id = String(form.get("sessionId") ?? "");
  if (id === user.sessionId) {
    await destroySession();
    redirect("/");
  }
  await prisma.session.deleteMany({ where: { id, userId: user.id } });
  redirect(safeNext(form.get("suite"), "/compte#appareils"));
}
