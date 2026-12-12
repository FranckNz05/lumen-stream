// Avatars proposes a l'inscription. Dessines localement : aucun service externe.

export type AvatarDef = { id: string; emoji: string; from: string; to: string };

export const AVATARS: AvatarDef[] = [
  { id: "renard", emoji: "🦊", from: "#f97316", to: "#b91c1c" },
  { id: "panda", emoji: "🐼", from: "#64748b", to: "#0f172a" },
  { id: "tigre", emoji: "🐯", from: "#f59e0b", to: "#c2410c" },
  { id: "lion", emoji: "🦁", from: "#eab308", to: "#a16207" },
  { id: "grenouille", emoji: "🐸", from: "#22c55e", to: "#15803d" },
  { id: "pieuvre", emoji: "🐙", from: "#ec4899", to: "#7e22ce" },
  { id: "hibou", emoji: "🦉", from: "#a16207", to: "#422006" },
  { id: "koala", emoji: "🐨", from: "#94a3b8", to: "#334155" },
  { id: "singe", emoji: "🐵", from: "#d97706", to: "#78350f" },
  { id: "licorne", emoji: "🦄", from: "#c084fc", to: "#db2777" },
  { id: "dragon", emoji: "🐲", from: "#10b981", to: "#065f46" },
  { id: "alien", emoji: "👽", from: "#06b6d4", to: "#1e3a8a" },
];

export function getAvatar(id: string | null | undefined): AvatarDef {
  return AVATARS.find((a) => a.id === id) ?? AVATARS[0];
}
