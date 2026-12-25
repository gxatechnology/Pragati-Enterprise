"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";

interface MarqueeItem {
  label: string;
  href: string;
  thumb: string;
  alt: string;
}

const MARQUEE_ITEMS: MarqueeItem[] = [
  {
    label: "Octagonal Fan Boxes",
    href: "/products/octagonal-ceiling-fan-box/",
    thumb: "/assets/products/ceiling-fan-boxes/golden-octagonal-fan-box/golden-octagonal-fan-box-01-01.webp",
    alt: "Octagonal Ceiling Fan Box",
  },
  {
    label: "PVC Fan Box",
    href: "/products/pvc-fan-box/",
    thumb: "/assets/products/ceiling-fan-boxes/black-metal-fan-box/black-metal-fan-box-03-01.webp",
    alt: "PVC Fan Box (Black Octagonal)",
  },
  {
    label: "MS Katora Fan Box",
    href: "/products/mild-steel-katora-fan-box/",
    thumb: "/assets/products/ceiling-fan-boxes/round-golden-ceiling-fan-box/round-golden-ceiling-fan-box-12-01.webp",
    alt: "Mild Steel Katora Round Fan Box",
  },
  {
    label: "Zinc Cunsheild Box",
    href: "/products/zinc-concealed-box/",
    thumb: "/assets/products/concealed-boxes/golden-round-concealed-box/golden-round-concealed-box-06-01.webp",
    alt: "Zinc Concealed Box (Golden Cunsheild)",
  },
  {
    label: "GI & MS Modular Box",
    href: "/products/ms-modular-electrical-box/",
    thumb: "/assets/products/modular-switch-boxes/metal-modular-switch-box/metal-modular-switch-box-10-01.webp",
    alt: "GI / MS Modular Electrical Switch Box",
  },
  {
    label: "PVC Ceiling Boxes",
    href: "/products/?category=pvc-electrical-boxes",
    thumb: "/assets/products/pvc-junction-boxes/multicolor-pvc-junction-boxes/multicolor-pvc-junction-boxes-16-01.webp",
    alt: "Multicolor PVC Ceiling & 4-Way Junction Boxes",
  },
  {
    label: "PVC Pipe Bends",
    href: "/products/pvc-conduit-pipe-bend/",
    thumb: "/assets/products/conduit-accessories/pvc-conduit-pipe-bend/pvc-conduit-pipe-bend-17-01.webp",
    alt: "PVC Conduit Pipe Bend / Plastic Elbow",
  },
  {
    label: "Surface PVC Boxes",
    href: "/products/?category=junction-box-covers",
    thumb: "/assets/products/junction-box-covers/black-round-electrical-cover/black-round-electrical-cover-19-01.webp",
    alt: "Black PVC Round Junction Box with Cover",
  },
  {
    label: "Industrial Packaging",
    href: "/products/?category=industrial-packaging",
    thumb: "/assets/products/industrial-packaging/wrapping-film/wrapping-film-01.webp",
    alt: "Transparent Wrapping Film Roll and BOPP Packing Tapes",
  },
];

function MarqueeGroup({
  groupKey,
  accessible = false,
}: {
  groupKey: string;
  accessible?: boolean;
}) {
  return (
    <div
      className={`flex shrink-0 items-center ${!accessible ? "product-marquee-duplicate" : ""}`}
      aria-hidden={!accessible ? true : undefined}
    >
      {MARQUEE_ITEMS.map((item) => (
        <Link
          key={`${groupKey}-${item.label}`}
          href={item.href}
          tabIndex={accessible ? undefined : -1}
          className="group flex shrink-0 items-center gap-3 px-5 sm:px-7 py-2 rounded-lg transition-colors hover:bg-[#F4F6F9]"
        >
          <span className="h-11 w-11 shrink-0 rounded-md border border-slate-200 bg-white p-1 flex items-center justify-center">
            <Image
              src={item.thumb}
              alt={accessible ? item.alt : ""}
              width={44}
              height={44}
              loading="eager"
              className="max-h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </span>
          <span className="text-sm font-semibold text-[#10233F] group-hover:text-[#1456D8] whitespace-nowrap">
            {item.label}
          </span>
        </Link>
      ))}
    </div>
  );
}

export function ProductCategoryMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Electrical product categories marquee"
      className="border-y border-slate-200 bg-white py-6 sm:py-7"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-[#10233F]">
              Product <span className="text-[#C79532]">Range</span> &amp;{" "}
              <span className="text-[#1456D8]">Categories</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Electrical boxes, conduit fittings &amp; industrial packaging supply
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            aria-label={paused ? "Resume product strip" : "Pause product strip"}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#1456D8] hover:text-[#1456D8] transition-colors cursor-pointer"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>

        <div className="product-marquee-shell relative w-full overflow-hidden py-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-white via-white/85 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-white via-white/85 to-transparent"
          />

          <div
            className="product-marquee-track items-center"
            data-paused={paused ? "true" : "false"}
          >
            <MarqueeGroup groupKey="a1" accessible />
            <MarqueeGroup groupKey="a2" />
          </div>
        </div>
      </div>
    </section>
  );
}
