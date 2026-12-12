import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { catalog } from "@/data/catalog";
import { getAccess, getCurrentUser } from "@/lib/auth";
import { getEpisode, getTitle, nextEpisode, similar } from "@/lib/catalog";
import { prisma } from "@/lib/prisma";
import { Player, type PlayerProps } from "./Player";

export function generateStaticParams() {
  return catalog.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/regarder/[slug]">): Promise<Metadata> {
  const t = getTitle((await params).slug);
  return t ? { title: `Regarder ${t.title}` } : {};
}

export default function WatchPage({ params, searchParams }: PageProps<"/regarder/[slug]">) {
  return (
    <div className="fixed inset-0 z-50 bg-black">
      <Suspense
        fallback={
          <div className="grid h-full place-items-center">
            <div className="size-14 animate-spin rounded-full border-4 border-white/20 border-t-accent" />
          </div>
        }
      >
        <Watch params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

/** Verifie les droits avant d'afficher le lecteur : compte, abonnement, appareil. */
async function Watch({ params, searchParams }: PageProps<"/regarder/[slug]">) {
  const { slug } = await params;
  const sp = await searchParams;
  const t = getTitle(slug);
  if (!t) notFound();

  let episodeKey = typeof sp.e === "string" ? sp.e : "";
  if (t.kind === "serie" && !getEpisode(t, episodeKey)) episodeKey = "s1e1";
  if (t.kind === "film") episodeKey = "";
  const episode = episodeKey ? getEpisode(t, episodeKey) : undefined;
  const here = `/regarder/${slug}${episodeKey ? `?e=${episodeKey}` : ""}`;

  const user = await getCurrentUser();
  if (!user) redirect(`/connexion?suite=${encodeURIComponent(here)}`);
  const access = await getAccess(user);
  if (!access.subscription) redirect("/abonnement");
  if (access.denied === "DEVICE_TYPE") redirect(`/abonnement?appareil=${user.deviceType}`);
  if (!access.deviceAllowed) redirect("/compte?limite=1#appareils");

  const maxQuality = access.subscription.plan.maxQuality;
  const available = episode?.qualities ?? t.qualities;
  const qualities = available.filter((q) => q <= maxQuality);

  const saved = await prisma.watchProgress.findUnique({
    where: { userId_slug_episode: { userId: user.id, slug, episode: episodeKey } },
  });

  const nextEp = episodeKey ? nextEpisode(t, episodeKey) : undefined;
  const nextTitle = nextEp ? undefined : similar(t, 1)[0];
  const next: PlayerProps["next"] = nextEp
    ? {
        href: `/regarder/${slug}?e=${nextEp}`,
        label: "Épisode suivant",
        title: getEpisode(t, nextEp)!.title,
        poster: getEpisode(t, nextEp)!.poster,
      }
    : nextTitle
      ? { href: `/titre/${nextTitle.slug}`, label: "À découvrir", title: nextTitle.title, poster: nextTitle.poster }
      : null;

  return (
    <Player
      slug={slug}
      episode={episodeKey}
      heading={t.title}
      subheading={
        episode
          ? `S${episodeKey.slice(1).split("e")[0]} É${episode.number} · ${episode.title}`
          : `${t.year} · ${t.director}`
      }
      poster={episode?.poster ?? t.poster}
      duration={episode?.duration ?? t.duration}
      qualities={qualities.length ? qualities : [Math.min(...available)]}
      planName={access.subscription.plan.name}
      lockedQualities={available.filter((q) => q > maxQuality)}
      resumeAt={saved?.time ?? 0}
      backHref={`/titre/${slug}`}
      next={next}
    />
  );
}
