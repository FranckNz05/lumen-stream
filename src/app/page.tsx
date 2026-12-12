import Link from "next/link";
import { ContinueRow } from "@/components/ContinueRow";
import { Hero } from "@/components/Hero";
import { PosterCard } from "@/components/PosterCard";
import { Row } from "@/components/Row";
import { featured, homeRows } from "@/lib/catalog";

export default function Home() {
  return (
    <>
      <Hero items={featured()} />
      <div className="relative z-10 -mt-12 space-y-10 pb-16">
        <ContinueRow />
        {homeRows().map((row) => (
          <Row
            key={row.title}
            title={row.title}
            action={
              <Link href="/recherche" className="text-sm text-white/50 hover:text-accent">
                Voir tout
              </Link>
            }
          >
            {row.items.map((t) => (
              <PosterCard key={t.slug} t={t} />
            ))}
          </Row>
        ))}
      </div>
    </>
  );
}
