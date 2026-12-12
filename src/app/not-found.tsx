import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-[70vh] place-items-center px-4 pt-16 text-center">
      <div>
        <p className="text-6xl font-black text-accent">404</p>
        <p className="mt-3 text-lg">Ce titre n&apos;existe pas (ou plus).</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-accent px-5 py-2.5 font-semibold text-ink">
          Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}
