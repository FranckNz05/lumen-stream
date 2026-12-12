import "server-only";
import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { io } from "next/cache";
import { cookies, headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { getPlan, WELCOME_OFFER, type DeviceType, type PeriodId, type PlanInfo } from "@/lib/plans";

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

export const SESSION_COOKIE = "lumen_session";
const SESSION_DAYS = 30;

// ---------------------------------------------------------------------------
// Mots de passe
// ---------------------------------------------------------------------------

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString("base64")}$${key.toString("base64")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [algo, saltB64, keyB64] = stored.split("$");
  if (algo !== "scrypt" || !saltB64 || !keyB64) return false;
  const expected = Buffer.from(keyB64, "base64");
  const key = await scrypt(password, Buffer.from(saltB64, "base64"), expected.length);
  return timingSafeEqual(key, expected);
}

// ---------------------------------------------------------------------------
// Sessions (une session = un appareil)
// ---------------------------------------------------------------------------

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/** Nom lisible de l'appareil, deduit du navigateur. */
export function deviceLabel(ua: string): string {
  const browser = /Edg\//.test(ua)
    ? "Edge"
    : /OPR\//.test(ua)
      ? "Opera"
      : /Chrome\//.test(ua)
        ? "Chrome"
        : /Firefox\//.test(ua)
          ? "Firefox"
          : /Safari\//.test(ua)
            ? "Safari"
            : "Navigateur";
  if (detectDeviceType(ua) === "TV") {
    const brand = /Tizen|SMART-TV/i.test(ua) ? "Samsung" : /Web0S|webOS|NetCast/i.test(ua) ? "LG" : /BRAVIA/i.test(ua) ? "Sony" : /AFT/.test(ua) ? "Fire TV" : /CrKey/.test(ua) ? "Chromecast" : /Hisense|VIDAA/i.test(ua) ? "Hisense" : "";
    return `TV ${brand}`.trim();
  }
  const os = /iPhone/.test(ua)
    ? "iPhone"
    : /iPad/.test(ua)
      ? "iPad"
      : /Android/.test(ua)
        ? /Mobile/.test(ua)
          ? "Android"
          : "Tablette Android"
        : /Windows/.test(ua)
          ? "Windows"
          : /Mac OS X/.test(ua)
            ? "Mac"
            : /Linux/.test(ua)
              ? "Linux"
              : "Appareil";
  return `${browser} sur ${os}`;
}

/**
 * Type d'appareil, deduit du navigateur.
 *
 * Attention : un navigateur peut mentir sur son identite. Cette detection
 * suffit pour orienter les abonnes vers la bonne formule ; un controle strict
 * de la TV passera par une application TV dediee.
 */
export function detectDeviceType(ua: string): DeviceType {
  if (/SmartTV|SMART-TV|Smart-TV|Tizen|Web0S|webOS.TV|NetCast|HbbTV|BRAVIA|AFT[A-Z]|CrKey|GoogleTV|Android TV|AndroidTV|Roku|AppleTV|Viera|Philips|Hisense|VIDAA/i.test(ua)) {
    return "TV";
  }
  if (/iPad|Tablet/i.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua))) return "TABLET";
  if (/iPhone|iPod|Android.*Mobile|Mobile Safari|Windows Phone/i.test(ua)) return "PHONE";
  return "COMPUTER";
}

export async function createSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  const ua = (await headers()).get("user-agent") ?? "";
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86_400_000);
  await prisma.session.create({
    data: { userId, tokenHash: hashToken(token), device: deviceLabel(ua), deviceType: detectDeviceType(ua), expiresAt },
  });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await prisma.session.deleteMany({ where: { tokenHash: hashToken(token) } });
  jar.delete(SESSION_COOKIE);
}

export type CurrentUser = {
  id: string;
  email: string;
  pseudo: string;
  avatar: string;
  createdAt: Date;
  sessionId: string;
  deviceType: DeviceType;
};

/** Utilisateur connecte, ou null. Prolonge la session a chaque usage. */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  // Lecture a chaque requete (date d'expiration comparee a l'heure courante).
  await io();
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { user: { select: { id: true, email: true, pseudo: true, avatar: true, createdAt: true } } },
  });
  if (!session) return null;
  if (session.expiresAt < new Date()) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }
  // On ne reecrit lastSeenAt qu'une fois par minute pour menager la base.
  if (Date.now() - session.lastSeenAt.getTime() > 60_000) {
    await prisma.session.update({
      where: { id: session.id },
      data: { lastSeenAt: new Date(), expiresAt: new Date(Date.now() + SESSION_DAYS * 86_400_000) },
    });
  }
  return { ...session.user, sessionId: session.id, deviceType: session.deviceType };
}

// ---------------------------------------------------------------------------
// Droits de lecture
// ---------------------------------------------------------------------------

export type Access = {
  subscription: { id: string; plan: PlanInfo; period: PeriodId; endsAt: Date } | null;
  /** cet appareil peut regarder : bon type d'appareil et dans la limite de la formule */
  deviceAllowed: boolean;
  /** pourquoi l'appareil est refuse */
  denied: "NO_SUBSCRIPTION" | "DEVICE_TYPE" | "DEVICE_LIMIT" | null;
  deviceCount: number;
  /** ids des sessions qui comptent dans la limite d'appareils */
  allowedSessionIds: string[];
};

export async function getActiveSubscription(userId: string) {
  return prisma.subscription.findFirst({
    where: { userId, status: "ACTIVE", startsAt: { lte: new Date() }, endsAt: { gt: new Date() } },
    orderBy: { endsAt: "desc" },
  });
}

/**
 * Un appareil peut regarder si :
 * 1. son type (telephone, ordinateur, TV) est inclus dans la formule ;
 * 2. il fait partie des N premiers appareils de ce type connectes (N = limite
 *    de la formule). Un appareil en trop doit en deconnecter un autre depuis
 *    "Mon compte > Appareils".
 */
export async function getAccess(user: CurrentUser): Promise<Access> {
  const [sub, sessions] = await Promise.all([
    getActiveSubscription(user.id),
    prisma.session.findMany({
      where: { userId: user.id, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: "asc" },
      select: { id: true, deviceType: true },
    }),
  ]);
  const plan = sub ? getPlan(sub.plan) : undefined;
  if (!sub || !plan) {
    return { subscription: null, deviceAllowed: false, denied: "NO_SUBSCRIPTION", deviceCount: sessions.length, allowedSessionIds: [] };
  }
  const allowedSessionIds = sessions
    .filter((s) => plan.deviceTypes.includes(s.deviceType))
    .slice(0, plan.devices)
    .map((s) => s.id);
  const denied = !plan.deviceTypes.includes(user.deviceType)
    ? "DEVICE_TYPE"
    : !allowedSessionIds.includes(user.sessionId)
      ? "DEVICE_LIMIT"
      : null;
  return {
    subscription: { id: sub.id, plan, period: sub.period, endsAt: sub.endsAt },
    deviceAllowed: denied === null,
    denied,
    deviceCount: sessions.length,
    allowedSessionIds,
  };
}

// ---------------------------------------------------------------------------
// Offre de bienvenue
// ---------------------------------------------------------------------------

/**
 * Date limite de l'offre de bienvenue, ou null si l'utilisateur n'y a plus
 * droit (compte trop ancien, ou deja un paiement reussi).
 */
export async function welcomeOfferUntil(user: { id: string; createdAt: Date }): Promise<Date | null> {
  const until = new Date(user.createdAt.getTime() + WELCOME_OFFER.validDays * 86_400_000);
  if (until <= new Date()) return null;
  const paid = await prisma.payment.count({ where: { userId: user.id, status: "SUCCEEDED" } });
  return paid === 0 ? until : null;
}
