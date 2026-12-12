"use client";

import { useRef } from "react";
import type { ReactNode } from "react";

export function Row({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  const scroller = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = scroller.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section className="group/row relative">
      <div className="mb-3 flex items-end justify-between px-4 sm:px-8">
        <h2 className="text-lg font-bold sm:text-xl">{title}</h2>
        {action}
      </div>
      <div className="relative">
        <div
          ref={scroller}
          className="no-scrollbar grid auto-cols-[60%] grid-flow-col gap-3 overflow-x-auto scroll-smooth px-4 pb-2 sm:auto-cols-[32%] sm:px-8 lg:auto-cols-[19%]"
        >
          {children}
        </div>
        <button
          aria-label="Défiler vers la gauche"
          onClick={() => scroll(-1)}
          className="absolute left-0 top-0 hidden h-[calc(100%-3rem)] w-8 place-items-center bg-gradient-to-r from-ink to-transparent text-3xl opacity-0 transition group-hover/row:opacity-100 sm:grid"
        >
          ‹
        </button>
        <button
          aria-label="Défiler vers la droite"
          onClick={() => scroll(1)}
          className="absolute right-0 top-0 hidden h-[calc(100%-3rem)] w-8 place-items-center bg-gradient-to-l from-ink to-transparent text-3xl opacity-0 transition group-hover/row:opacity-100 sm:grid"
        >
          ›
        </button>
      </div>
    </section>
  );
}
