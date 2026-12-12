import { getAvatar } from "@/lib/avatars";

export function Avatar({ id, size = 40, className = "" }: { id: string; size?: number; className?: string }) {
  const a = getAvatar(id);
  return (
    <span
      aria-hidden
      className={`inline-grid shrink-0 place-items-center rounded-xl ${className}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${a.from}, ${a.to})`,
        fontSize: size * 0.55,
        lineHeight: 1,
      }}
    >
      {a.emoji}
    </span>
  );
}
