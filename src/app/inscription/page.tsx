import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthShell } from "@/components/AuthShell";
import { SignupForm } from "./SignupForm";

export const metadata: Metadata = { title: "Créer un compte" };

export default function SignupPage({ searchParams }: PageProps<"/inscription">) {
  return (
    <AuthShell
      title="Créer un compte"
      subtitle="Choisissez votre pseudo et votre avatar, puis votre formule."
      footer={
        <>
          Déjà inscrit ?{" "}
          <Link href="/connexion" className="font-semibold text-accent hover:underline">
            Se connecter
          </Link>
        </>
      }
    >
      <Suspense>
        <SignupForm searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}
