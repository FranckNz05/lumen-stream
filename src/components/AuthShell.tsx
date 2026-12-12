import Link from "next/link";
import type { ReactNode } from "react";

export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle?: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="relative grid min-h-screen place-items-center px-4 pb-12 pt-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(245,179,1,0.15),transparent_60%)]" />
      <div className="w-full max-w-md rounded-3xl border border-line bg-panel/80 p-6 shadow-2xl backdrop-blur sm:p-8">
        <Link href="/" className="mb-6 inline-flex items-center gap-2 text-lg font-black">
          <span className="grid size-7 place-items-center rounded-lg bg-accent text-sm text-ink">L</span>
          Lumen
        </Link>
        <h1 className="text-2xl font-black">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-white/60">{subtitle}</p>}
        <div className="mt-6">{children}</div>
        {footer && <div className="mt-6 border-t border-line pt-5 text-center text-sm text-white/60">{footer}</div>}
      </div>
    </div>
  );
}

export function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-white/70">{label}</span>
      <input
        {...props}
        className="h-12 w-full rounded-xl border border-line bg-ink px-4 outline-none placeholder:text-white/30 focus:border-accent"
      />
    </label>
  );
}

export function FormMessage({ error, ok }: { error?: string; ok?: string }) {
  if (!error && !ok) return null;
  return (
    <p
      role={error ? "alert" : "status"}
      className={`rounded-xl px-4 py-3 text-sm ${error ? "bg-red-500/15 text-red-200" : "bg-emerald-500/15 text-emerald-200"}`}
    >
      {error ?? ok}
    </p>
  );
}

export function SubmitButton({ pending, children }: { pending: boolean; children: ReactNode }) {
  return (
    <button
      disabled={pending}
      className="h-12 w-full rounded-xl bg-accent font-bold text-ink transition hover:bg-accent-strong disabled:opacity-60"
    >
      {pending ? "Patientez…" : children}
    </button>
  );
}
