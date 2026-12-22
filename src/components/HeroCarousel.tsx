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
      className="relative rounded-xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_14px_34px_-12px_rgba(57,35,108,0.18)]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Pragati Enterprise core technology solutions"
    >
      <div className="relative aspect-[16/8] sm:aspect-[16/7] min-h-[195px] sm:min-h-[260px] w-full bg-[#111827]">
        <Image
          key={current.id}
          src={current.image}
          alt={current.imageAlt}
          fill
          priority={activeIndex === 0}
          sizes="(max-width: 1024px) 100vw, 580px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/40 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-6 text-white">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-blue-200">
            {current.eyebrow}
          </p>
          <p className="mt-1 text-base sm:text-xl font-semibold leading-snug text-white">
            {current.headline}
          </p>
          <p className="mt-1 hidden sm:line-clamp-2 text-sm text-slate-200">
            {current.subcopy}
          </p>
          <div className="mt-2.5 sm:mt-3 flex items-center justify-between gap-4">
            <Link
              href={current.href}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white hover:text-blue-200 underline underline-offset-4"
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
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/25 bg-[#111827]/65 text-white hover:bg-[#111827]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_CAROUSEL_SLIDES.length)}
                aria-label="Next solution slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/25 bg-[#111827]/65 text-white hover:bg-[#111827]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-slate-200 bg-[#F5F7FC]">
        {HERO_CAROUSEL_SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={active}
              className={`px-3 py-2.5 text-left text-xs font-medium transition-colors border-r last:border-r-0 border-slate-200 cursor-pointer ${
                active
                  ? "bg-white text-[#39236C] font-semibold shadow-[inset_0_2px_0_0_#244BD7]"
                  : "text-slate-600 hover:bg-white/70 hover:text-[#111827]"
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
