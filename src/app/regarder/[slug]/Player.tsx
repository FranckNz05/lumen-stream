"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { formatClock } from "@/lib/catalog";
import { saveProgress } from "@/lib/library";

const QUALITY_KEY = "lumen.quality";
const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const noopSubscribe = () => () => {};

function preferredQuality(available: number[]): number {
  let wanted = 480;
  try {
    wanted = Number(localStorage.getItem(QUALITY_KEY)) || 480;
  } catch {}
  // la meilleure qualite disponible qui ne depasse pas la preference
  const ok = available.filter((q) => q <= wanted);
  return ok.length ? Math.max(...ok) : Math.min(...available);
}

export type PlayerProps = {
  slug: string;
  /** "" pour un film, "s1e2" pour un episode */
  episode: string;
  heading: string;
  subheading: string;
  poster: string;
  duration: number;
  /** qualites autorisees par la formule */
  qualities: number[];
  /** qualites existantes mais reservees a une formule superieure */
  lockedQualities: number[];
  planName: string;
  resumeAt: number;
  backHref: string;
  next: { href: string; label: string; title: string; poster: string } | null;
};

export function Player({
  slug,
  episode,
  heading,
  subheading,
  poster,
  duration: initialDuration,
  qualities,
  lockedQualities,
  planName,
  resumeAt: savedTime,
  backHref,
  next,
}: PlayerProps) {
  const router = useRouter();
  const video = useRef<HTMLVideoElement>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // position a rejoindre au prochain chargement de la video (reprise, changement de qualite)
  const resumeAt = useRef(savedTime);

  const [chosenQuality, setQuality] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(initialDuration);
  const [buffered, setBuffered] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [waiting, setWaiting] = useState(true);
  const [controls, setControls] = useState(true);
  const [menu, setMenu] = useState(false);
  const [ended, setEnded] = useState(false);
  const [error, setError] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Qualite memorisee dans le navigateur (null pendant le rendu serveur)
  const storedQuality = useSyncExternalStore(
    noopSubscribe,
    () => preferredQuality(qualities),
    () => null,
  );
  const quality = chosenQuality ?? storedQuality;
  // Le flux passe par le serveur, qui verifie l'abonnement a chaque requete.
  const src = quality ? `/api/stream?t=${slug}${episode ? `&e=${episode}` : ""}&q=${quality}` : undefined;

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((t) => (t === msg ? null : t)), 1200);
  };

  const showControls = useCallback(() => {
    setControls(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (!video.current?.paused) {
        setControls(false);
        setMenu(false);
      }
    }, 3000);
  }, []);

  const togglePlay = useCallback(() => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }, []);

  const seekBy = useCallback((delta: number) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = Math.min(Math.max(0, v.currentTime + delta), v.duration || Infinity);
    flash(`${delta > 0 ? "+" : "−"}${Math.abs(delta)} s`);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else wrapper.current?.requestFullscreen().catch(() => {});
  }, []);

  const toggleMute = useCallback(() => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
  }, []);

  // Raccourcis clavier
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      const v = video.current;
      if (!v) return;
      switch (e.key.toLowerCase()) {
        case " ":
        case "k":
          e.preventDefault();
          togglePlay();
          break;
        case "arrowright":
        case "l":
          seekBy(10);
          break;
        case "arrowleft":
        case "j":
          seekBy(-10);
          break;
        case "arrowup":
          e.preventDefault();
          v.volume = Math.min(1, v.volume + 0.1);
          v.muted = false;
          break;
        case "arrowdown":
          e.preventDefault();
          v.volume = Math.max(0, v.volume - 0.1);
          break;
        case "m":
          toggleMute();
          break;
        case "f":
          toggleFullscreen();
          break;
        case "escape":
          if (!document.fullscreenElement) router.push(backHref);
          break;
        default:
          return;
      }
      showControls();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, seekBy, showControls, backHref, toggleFullscreen, toggleMute, togglePlay]);

  // Sauvegarde reguliere de la progression
  useEffect(() => {
    const id = setInterval(() => {
      const v = video.current;
      if (v && !v.paused) saveProgress(slug, episode, v.currentTime, v.duration);
    }, 5000);
    const persist = () => {
      const v = video.current;
      if (v) saveProgress(slug, episode, v.currentTime, v.duration, true);
    };
    window.addEventListener("pagehide", persist);
    return () => {
      clearInterval(id);
      window.removeEventListener("pagehide", persist);
      persist();
    };
  }, [slug, episode]);

  const changeQuality = (q: number) => {
    const v = video.current;
    resumeAt.current = v?.currentTime ?? 0;
    try {
      localStorage.setItem(QUALITY_KEY, String(q));
    } catch {}
    setWaiting(true);
    setQuality(q);
    setMenu(false);
  };

  const changeSpeed = (s: number) => {
    if (video.current) video.current.playbackRate = s;
    setSpeed(s);
    setMenu(false);
  };

  const pip = async () => {
    const v = video.current;
    if (!v) return;
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else await v.requestPictureInPicture();
    } catch {}
  };

  const played = duration ? (time / duration) * 100 : 0;
  const bufferedPct = duration ? (buffered / duration) * 100 : 0;

  return (
    <div
      ref={wrapper}
      className={`fixed inset-0 z-50 bg-black ${controls ? "" : "cursor-none"}`}
      onMouseMove={showControls}
      onTouchStart={showControls}
    >
      {src && (
        <video
          key={src}
          ref={video}
          src={src}
          poster={poster}
          autoPlay
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-contain"
          onClick={togglePlay}
          onDoubleClick={toggleFullscreen}
          onLoadedMetadata={(e) => {
            const v = e.currentTarget;
            setDuration(v.duration);
            v.playbackRate = speed;
            v.volume = volume;
            v.muted = muted;
            if (resumeAt.current > 0 && resumeAt.current < v.duration - 5) {
              v.currentTime = resumeAt.current;
            }
            resumeAt.current = 0;
          }}
          onPlay={() => {
            setPlaying(true);
            setEnded(false);
            showControls();
          }}
          onPause={() => {
            setPlaying(false);
            setControls(true);
            const v = video.current;
            if (v) saveProgress(slug, episode, v.currentTime, v.duration);
          }}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onProgress={(e) => {
            const b = e.currentTarget.buffered;
            if (b.length) setBuffered(b.end(b.length - 1));
          }}
          onVolumeChange={(e) => {
            setVolume(e.currentTarget.volume);
            setMuted(e.currentTarget.muted);
          }}
          onWaiting={() => setWaiting(true)}
          onCanPlay={() => setWaiting(false)}
          onPlaying={() => setWaiting(false)}
          onError={() => setError(true)}
          onEnded={(e) => {
            setEnded(true);
            setControls(true);
            saveProgress(slug, episode, e.currentTarget.duration, e.currentTarget.duration);
          }}
        />
      )}

      {/* Chargement */}
      {waiting && !error && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="size-14 animate-spin rounded-full border-4 border-white/20 border-t-accent" />
        </div>
      )}

      {/* Retour rapide (+/- 10 s) */}
      {toast && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="rounded-full bg-black/70 px-5 py-2 text-lg font-bold">{toast}</span>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 grid place-items-center bg-black/80 p-6 text-center">
          <div>
            <p className="text-lg font-semibold">La vidéo n&apos;a pas pu être chargée.</p>
            <p className="mt-1 text-sm text-white/60">
              Essayez une autre qualité ou réessayez plus tard. Si le problème continue, vérifiez votre{" "}
              <Link href="/compte" className="text-accent hover:underline">
                abonnement et vos appareils
              </Link>
              .
            </p>
            <div className="mt-5 flex justify-center gap-2">
              {qualities.map((q) => (
                <button
                  key={q}
                  onClick={() => {
                    setError(false);
                    changeQuality(q);
                  }}
                  className="rounded-full border border-white/30 px-4 py-1.5 text-sm hover:border-accent hover:text-accent"
                >
                  {q}p
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Fin de lecture : titre suivant */}
      {ended && next && (
        <div className="absolute bottom-28 right-6 z-20 w-80 overflow-hidden rounded-xl border border-line bg-panel/95 shadow-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={next.poster} alt="" className="aspect-video w-full object-cover" />
          <div className="p-4">
            <p className="text-xs uppercase tracking-widest text-white/50">{next.label}</p>
            <p className="mt-1 font-bold">{next.title}</p>
            <Link
              href={next.href}
              className="mt-3 inline-flex rounded-full bg-accent px-4 py-2 text-sm font-bold text-ink hover:bg-accent-strong"
            >
              Lancer
            </Link>
          </div>
        </div>
      )}

      {/* Barre du haut */}
      <div
        className={`absolute inset-x-0 top-0 flex items-center gap-4 bg-gradient-to-b from-black/80 to-transparent p-4 transition-opacity sm:p-6 ${
          controls ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <Link
          href={backHref}
          aria-label="Retour à la fiche"
          className="grid size-10 place-items-center rounded-full hover:bg-white/15"
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <div>
          <p className="text-lg font-bold leading-tight">{heading}</p>
          <p className="text-xs text-white/60">
            {subheading}
          </p>
        </div>
      </div>

      {/* Commandes du bas */}
      <div
        className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-4 pb-4 pt-16 transition-opacity sm:px-6 ${
          controls ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="w-16 text-right font-mono text-xs tabular-nums text-white/80">{formatClock(time)}</span>
          <input
            type="range"
            className="seek flex-1"
            min={0}
            max={duration || 0}
            step={0.1}
            value={time}
            aria-label="Position de lecture"
            style={{ ["--played" as string]: `${played}%`, ["--buffered" as string]: `${bufferedPct}%` }}
            onChange={(e) => {
              const v = video.current;
              const t = Number(e.target.value);
              if (v) v.currentTime = t;
              setTime(t);
            }}
          />
          <span className="w-16 font-mono text-xs tabular-nums text-white/60">-{formatClock(duration - time)}</span>
        </div>

        <div className="mt-3 flex items-center gap-1 sm:gap-2">
          <IconButton label={playing ? "Pause (k)" : "Lecture (k)"} onClick={togglePlay}>
            {playing ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /> : <path d="M7 4.5v15l13-7.5z" fill="currentColor" />}
          </IconButton>
          <IconButton label="Reculer de 10 s (j)" onClick={() => seekBy(-10)}>
            <path d="M11 7 6 12l5 5M18 7l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="2" />
          </IconButton>
          <IconButton label="Avancer de 10 s (l)" onClick={() => seekBy(10)}>
            <path d="m13 7 5 5-5 5M6 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
          </IconButton>

          <div className="group/vol flex items-center">
            <IconButton label={muted ? "Activer le son (m)" : "Couper le son (m)"} onClick={toggleMute}>
              <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
              {muted || volume === 0 ? (
                <path d="m16 9 5 6m0-6-5 6" stroke="currentColor" strokeWidth="2" />
              ) : (
                <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" />
              )}
            </IconButton>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              aria-label="Volume"
              className="seek w-0 opacity-0 transition-all group-hover/vol:w-24 group-hover/vol:opacity-100 focus:w-24 focus:opacity-100"
              style={{ ["--played" as string]: `${(muted ? 0 : volume) * 100}%`, ["--buffered" as string]: "0%" }}
              onChange={(e) => {
                const v = video.current;
                if (!v) return;
                v.volume = Number(e.target.value);
                v.muted = v.volume === 0;
              }}
            />
          </div>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <div className="relative">
              <button
                onClick={() => setMenu((m) => !m)}
                aria-expanded={menu}
                className="rounded-md px-3 py-2 text-sm font-semibold hover:bg-white/15"
              >
                {quality}p{speed !== 1 ? ` · ${speed}×` : ""}
              </button>
              {menu && (
                <div className="absolute bottom-12 right-0 w-56 rounded-xl border border-line bg-panel/95 p-2 text-sm shadow-2xl backdrop-blur">
                  <p className="px-2 pb-1 pt-1 text-xs uppercase tracking-widest text-white/40">Qualité</p>
                  {[...qualities].reverse().map((q) => (
                    <MenuItem key={q} active={q === quality} onClick={() => changeQuality(q)}>
                      {q}p {q >= 1080 ? "HD" : q <= 240 ? "· économie de données" : ""}
                    </MenuItem>
                  ))}
                  {lockedQualities.map((q) => (
                    <Link
                      key={q}
                      href="/abonnement"
                      className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-white/40 hover:bg-white/10"
                      title={`Non incluse dans la formule ${planName}`}
                    >
                      <span>{q}p HD</span>
                      <span className="text-[10px] uppercase tracking-wider text-accent">Passer en HD</span>
                    </Link>
                  ))}
                  <p className="px-2 pb-1 pt-3 text-xs uppercase tracking-widest text-white/40">Vitesse</p>
                  <div className="grid grid-cols-3 gap-1">
                    {SPEEDS.map((s) => (
                      <MenuItem key={s} active={s === speed} onClick={() => changeSpeed(s)}>
                        {s}×
                      </MenuItem>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <IconButton label="Image dans l'image" onClick={pip}>
              <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
              <rect x="12" y="11" width="7" height="6" rx="1" fill="currentColor" />
            </IconButton>
            <IconButton label="Plein écran (f)" onClick={toggleFullscreen}>
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth="2" />
            </IconButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid size-10 place-items-center rounded-full text-white/90 hover:bg-white/15 hover:text-white"
    >
      <svg viewBox="0 0 24 24" className="size-6">
        {children}
      </svg>
    </button>
  );
}

function MenuItem({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`w-full rounded-md px-2 py-1.5 text-left ${active ? "bg-accent text-ink font-bold" : "hover:bg-white/10"}`}
    >
      {children}
    </button>
  );
}
