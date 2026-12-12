"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { logout } from "@/app/actions/auth";
import { refreshMe, useMe } from "@/lib/library";
import { Avatar } from "./Avatar";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/recherche", label: "Catalogue" },
  { href: "/favoris", label: "Favoris" },
];

const HIDDEN_ON = ["/regarder"];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Connexion, deconnexion et paiement passent par des Server Actions suivies
  // d'une navigation : on recharge l'etat personnel a chaque changement de page.
  useEffect(() => {
    refreshMe();
  }, [pathname]);

  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? "bg-ink/95 backdrop-blur border-b border-line" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1600px] items-center gap-2 px-3 sm:gap-6 sm:px-8">
        <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-accent text-ink">L</span>
          <span className="hidden sm:inline">Lumen</span>
        </Link>
        <ul className="flex items-center text-sm sm:gap-1">
          {links.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`whitespace-nowrap rounded-md px-2 py-2 transition-colors sm:px-3 ${
                    active ? "text-white font-semibold" : "text-white/60 hover:text-white"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Link
            href="/recherche"
            aria-label="Rechercher"
            className="hidden size-10 shrink-0 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white sm:grid"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </Link>
          <AccountArea />
        </div>
      </nav>
    </header>
  );
}

function AccountArea() {
  const me = useMe();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!menu.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  if (me.status === "loading") return <span className="size-9 animate-pulse rounded-xl bg-white/10" />;

  if (me.status === "anonymous") {
    const plain = pathname === "/" || pathname.startsWith("/connexion") || pathname.startsWith("/inscription");
    return (
      <>
        <Link
          href={plain ? "/connexion" : `/connexion?suite=${encodeURIComponent(pathname)}`}
          className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-white/80 hover:text-white"
        >
          Connexion
        </Link>
        <Link
          href="/inscription"
          className="hidden whitespace-nowrap rounded-full bg-accent px-4 py-2 text-sm font-bold text-ink hover:bg-accent-strong sm:inline-block"
        >
          S&apos;abonner
        </Link>
      </>
    );
  }

  return (
    <div ref={menu} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Mon compte"
        className="flex items-center gap-2 rounded-xl p-0.5 hover:bg-white/10"
      >
        <Avatar id={me.user.avatar} size={36} />
        <span className="hidden max-w-32 truncate pr-2 text-sm font-semibold md:inline">{me.user.pseudo}</span>
      </button>
      {open && (
        <div className="absolute right-0 top-12 w-64 overflow-hidden rounded-xl border border-line bg-panel shadow-2xl">
          <div className="flex items-center gap-3 border-b border-line p-4">
            <Avatar id={me.user.avatar} size={40} />
            <div className="min-w-0">
              <p className="truncate font-bold">{me.user.pseudo}</p>
              <p className="text-xs text-white/50">
                {me.subscription ? `Formule ${me.subscription.planName}` : "Aucun abonnement"}
              </p>
            </div>
          </div>
          <nav className="p-2 text-sm" onClick={() => setOpen(false)}>
            <Link href="/compte" className="block rounded-md px-3 py-2 hover:bg-white/10">
              Mon compte
            </Link>
            <Link href="/favoris" className="block rounded-md px-3 py-2 hover:bg-white/10">
              Mes favoris
            </Link>
            <Link href="/abonnement" className="block rounded-md px-3 py-2 hover:bg-white/10">
              {me.subscription ? "Changer de formule" : "S'abonner"}
            </Link>
            <Link href="/compte#appareils" className="block rounded-md px-3 py-2 hover:bg-white/10">
              Mes appareils
            </Link>
            <form action={logout}>
              <button className="w-full rounded-md px-3 py-2 text-left text-red-300 hover:bg-white/10">Se déconnecter</button>
            </form>
          </nav>
        </div>
      )}
    </div>
  );
}
