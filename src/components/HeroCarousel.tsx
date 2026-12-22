"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_CAROUSEL_SLIDES } from "@/data/nav";

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    const startDelay = setTimeout(() => {
      timer = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % HERO_CAROUSEL_SLIDES.length);
      }, 6000);
    }, 3000);

    return () => {
      clearTimeout(startDelay);
      if (timer) clearInterval(timer);
    };
  }, [isPaused]);

  const current = HERO_CAROUSEL_SLIDES[activeIndex];

  return (
    <div
      className="relative rounded-lg border border-slate-200 bg-white overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Pragati Enterprise core technology solutions"
    >
      <div className="relative aspect-[16/7] min-h-[220px] sm:min-h-[260px] w-full bg-slate-900">
        <Image
          key={current.id}
          src={current.image}
          alt={current.imageAlt}
          fill
          priority={activeIndex === 0}
          sizes="(max-width: 1024px) 100vw, 580px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6 text-white">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
            {current.eyebrow}
          </p>
          <p className="mt-1 text-lg sm:text-xl font-semibold leading-snug text-white">
            {current.headline}
          </p>
          <p className="mt-1.5 text-sm text-slate-200 line-clamp-2">
            {current.subcopy}
          </p>
          <div className="mt-3 flex items-center justify-between gap-4">
            <Link
              href={current.href}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-blue-200 underline underline-offset-4"
            >
              {current.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + HERO_CAROUSEL_SLIDES.length) % HERO_CAROUSEL_SLIDES.length)
                }
                aria-label="Previous solution slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/25 bg-slate-950/60 text-white hover:bg-slate-900"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_CAROUSEL_SLIDES.length)}
                aria-label="Next solution slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/25 bg-slate-950/60 text-white hover:bg-slate-900"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-slate-200 bg-slate-50">
        {HERO_CAROUSEL_SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={active}
              className={`px-3 py-2.5 text-left text-xs font-medium transition-colors border-r last:border-r-0 border-slate-200 ${
                active
                  ? "bg-white text-[#3D286B] font-semibold shadow-[inset_0_2px_0_0_#1D4ED8]"
                  : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
              }`}
            >
              <span className="block truncate">{slide.tabLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
