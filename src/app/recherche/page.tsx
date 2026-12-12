import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchView } from "./SearchView";

export const metadata: Metadata = { title: "Catalogue" };

export default function SearchPage({ searchParams }: PageProps<"/recherche">) {
  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-16 pt-24 sm:px-8">
      <h1 className="mb-6 text-3xl font-black">Catalogue</h1>
      <Suspense fallback={<div className="h-12 rounded-xl bg-panel" />}>
        <SearchView params={searchParams} />
      </Suspense>
    </div>
  );
}
