"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_PRODUCT_SHOWCASE } from "@/data/nav";

export function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    const delay = setTimeout(() => {
      timer = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % HERO_PRODUCT_SHOWCASE.length);
      }, 5500);
    }, 3000);

    return () => {
      clearTimeout(delay);
      if (timer) clearInterval(timer);
    };
  }, [isPaused]);

  const current = HERO_PRODUCT_SHOWCASE[activeIndex];

  return (
    <div
      className="relative rounded-xl border border-slate-200 bg-white overflow-hidden shadow-[0_14px_34px_-12px_rgba(16,35,63,0.16)]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured Pragati Enterprises electrical products"
    >
      {/* Clean Studio Product Presentation (object-contain, zero crop) */}
      <div className="relative h-[220px] sm:h-[290px] w-full bg-gradient-to-b from-[#F4F6F9] to-white p-4 sm:p-6 flex items-center justify-center">
        <Image
          key={current.id}
          src={current.image}
          alt={current.imageAlt}
          width={380}
          height={380}
          priority={activeIndex === 0}
          sizes="(max-width: 1024px) 90vw, 420px"
          className="max-h-[180px] sm:max-h-[240px] w-auto object-contain"
        />

        <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
          <span className="inline-flex items-center rounded-full border border-[#C79532]/40 bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#10233F]">
            {current.categoryLabel}
          </span>
        </div>

        <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setActiveIndex(
                (prev) => (prev - 1 + HERO_PRODUCT_SHOWCASE.length) % HERO_PRODUCT_SHOWCASE.length
              )
            }
            aria-label="Previous product slide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-300 bg-white/95 text-[#10233F] hover:border-[#1456D8] hover:text-[#1456D8] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) => (prev + 1) % HERO_PRODUCT_SHOWCASE.length)
            }
            aria-label="Next product slide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-300 bg-white/95 text-[#10233F] hover:border-[#1456D8] hover:text-[#1456D8] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Caption Bar */}
      <div className="border-t border-slate-200 bg-[#10233F] px-4 py-3.5 sm:px-5 text-white flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm sm:text-base font-bold truncate">{current.title}</p>
          <p className="text-xs text-slate-300 truncate mt-0.5">{current.subtitle}</p>
        </div>
        <Link
          href={current.href}
          className="shrink-0 inline-flex items-center gap-1 rounded bg-[#1456D8] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0F45B3] transition-colors"
        >
          View
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* 5 Showcase Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-slate-200 bg-[#F4F6F9]">
        {HERO_PRODUCT_SHOWCASE.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={active}
              className={`px-2 py-2 text-center text-[11px] font-medium transition-colors border-r last:border-r-0 border-slate-200 cursor-pointer ${
                active
                  ? "bg-white text-[#10233F] font-semibold shadow-[inset_0_2px_0_0_#C79532]"
                  : "text-slate-600 hover:bg-white/70 hover:text-[#10233F]"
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
