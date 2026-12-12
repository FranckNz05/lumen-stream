import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Lumen — Films libres en streaming", template: "%s · Lumen" },
  description:
    "Plateforme de streaming de films libres de droits : Blender Open Movies et classiques du domaine public.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {/* La barre depend de l'URL (page active) : elle arrive en streaming. */}
        <Suspense fallback={<div className="fixed inset-x-0 top-0 z-40 h-16" />}>
          <Navbar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-line px-4 py-8 text-center text-xs text-white/40 sm:px-8">
          Lumen diffuse uniquement des œuvres sous licence libre ou entrées dans le domaine public, hébergées par
          Wikimedia Commons. Crédits et licences sur chaque fiche.
        </footer>
      </body>
    </html>
  );
}
