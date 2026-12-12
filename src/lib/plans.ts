// Formules d'abonnement. Fichier partage client/serveur : aucune donnee sensible.

export type PlanId = "MOBILE" | "ESSENTIEL" | "STANDARD" | "PREMIUM";
export type PeriodId = "DAY" | "WEEK" | "MONTH";
/** Periodes proposees a tous (DAY est reserve a l'offre de bienvenue). */
export type RegularPeriodId = "WEEK" | "MONTH";
export type DeviceType = "PHONE" | "TABLET" | "COMPUTER" | "TV";

export const DEVICE_TYPES: Record<DeviceType, { label: string; icon: string }> = {
  PHONE: { label: "Téléphone", icon: "📱" },
  TABLET: { label: "Tablette", icon: "📱" },
  COMPUTER: { label: "Ordinateur", icon: "💻" },
  TV: { label: "Télévision", icon: "📺" },
};

/** Les trois familles affichees sur les formules (la tablette suit le telephone). */
export const DEVICE_FAMILIES = [
  { id: "mobile", label: "Téléphone et tablette", icon: "📱", types: ["PHONE", "TABLET"] as DeviceType[] },
  { id: "computer", label: "Ordinateur", icon: "💻", types: ["COMPUTER"] as DeviceType[] },
  { id: "tv", label: "Télévision", icon: "📺", types: ["TV"] as DeviceType[] },
];

export type PlanInfo = {
  id: PlanId;
  name: string;
  tagline: string;
  /** nombre d'appareils connectes en meme temps */
  devices: number;
  /** types d'appareils sur lesquels on peut regarder */
  deviceTypes: DeviceType[];
  /** qualite maximale, en lignes */
  maxQuality: number;
  qualityLabel: string;
  prices: Record<RegularPeriodId, number>;
  highlight?: boolean;
};

export const PLANS: PlanInfo[] = [
  {
    id: "MOBILE",
    name: "Mobile",
    tagline: "Sur votre téléphone, partout",
    devices: 1,
    deviceTypes: ["PHONE", "TABLET"],
    maxQuality: 480,
    qualityLabel: "SD 480p",
    prices: { WEEK: 750, MONTH: 2000 },
  },
  {
    id: "ESSENTIEL",
    name: "Essentiel",
    tagline: "Téléphone et ordinateur",
    devices: 1,
    deviceTypes: ["PHONE", "TABLET", "COMPUTER"],
    maxQuality: 1080,
    qualityLabel: "Full HD 1080p",
    prices: { WEEK: 1000, MONTH: 3000 },
  },
  {
    id: "STANDARD",
    name: "Standard",
    tagline: "Sur grand écran, à deux",
    devices: 2,
    deviceTypes: ["PHONE", "TABLET", "COMPUTER", "TV"],
    maxQuality: 1080,
    qualityLabel: "Full HD 1080p",
    prices: { WEEK: 2000, MONTH: 6000 },
    highlight: true,
  },
  {
    id: "PREMIUM",
    name: "Premium",
    tagline: "Toute la famille, toutes les TV",
    devices: 4,
    deviceTypes: ["PHONE", "TABLET", "COMPUTER", "TV"],
    maxQuality: 1080,
    qualityLabel: "Full HD 1080p",
    prices: { WEEK: 3000, MONTH: 9000 },
  },
];

export const PERIODS: Record<PeriodId, { label: string; short: string; hours: number }> = {
  DAY: { label: "24 heures", short: "24 h", hours: 24 },
  WEEK: { label: "Semaine", short: "semaine", hours: 7 * 24 },
  MONTH: { label: "Mois", short: "mois", hours: 30 * 24 },
};

/**
 * Offre de bienvenue : 24 h pour 500 FCFA, une seule fois, pendant les
 * premiers jours du compte et avant tout autre achat.
 */
export const WELCOME_OFFER = {
  plan: "ESSENTIEL" as PlanId,
  period: "DAY" as PeriodId,
  price: 500,
  /** l'offre reste disponible ce nombre de jours apres l'inscription */
  validDays: 7,
};

export function getPlan(id: string): PlanInfo | undefined {
  return PLANS.find((p) => p.id === id);
}

export function isPeriod(id: string): id is PeriodId {
  return id === "DAY" || id === "WEEK" || id === "MONTH";
}

/** Prix d'une formule pour une periode, ou undefined si la combinaison n'existe pas. */
export function priceFor(planId: string, period: string): number | undefined {
  if (period === "DAY") return planId === WELCOME_OFFER.plan ? WELCOME_OFFER.price : undefined;
  const plan = getPlan(planId);
  return plan && (period === "WEEK" || period === "MONTH") ? plan.prices[period] : undefined;
}

export function deviceTypesLabel(types: DeviceType[]): string {
  return DEVICE_FAMILIES.filter((f) => f.types.some((t) => types.includes(t)))
    .map((f) => f.label.toLowerCase())
    .join(", ");
}

export function formatFcfa(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(Math.round(amount))} FCFA`;
}

export function formatDate(d: Date | string): string {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(d));
}

export function formatDateTime(d: Date | string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(d));
}
