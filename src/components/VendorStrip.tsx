"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

interface BrandLogo {
  name: string;
  src: string;
  width: number;
  height: number;
  heightClass: string;
}

const VENDOR_BRANDS: BrandLogo[] = [
  {
    name: "CP PLUS",
    src: "/assets/brands/cp-plus.webp",
    width: 107,
    height: 33,
    heightClass: "h-7 sm:h-8",
  },
  {
    name: "D-Link",
    src: "/assets/brands/d-link.webp",
    width: 101,
    height: 33,
    heightClass: "h-7 sm:h-8",
  },
  {
    name: "EnGenius",
    src: "/assets/brands/engenius.webp",
    width: 107,
    height: 33,
    heightClass: "h-7 sm:h-8",
  },
  {
    name: "eSSL",
    src: "/assets/brands/essl.webp",
    width: 61,
    height: 33,
    heightClass: "h-7 sm:h-8",
  },
  {
    name: "Cisco",
    src: "/assets/brands/cisco.webp",
    width: 63,
    height: 38,
    heightClass: "h-8 sm:h-9",
  },
  {
    name: "Alcatel-Lucent",
    src: "/assets/brands/alcatel-lucent.webp",
    width: 121,
    height: 33,
    heightClass: "h-7 sm:h-8",
  },
];

function BrandGroup({
  groupKey,
  accessible = false,
}: {
  groupKey: string;
  accessible?: boolean;
}) {
  return (
    <div
      className={`flex shrink-0 items-center ${!accessible ? "vendor-marquee-duplicate" : ""}`}
      aria-hidden={!accessible ? true : undefined}
    >
      {VENDOR_BRANDS.map((brand) => (
        <div
          key={`${groupKey}-${brand.name}`}
          className="flex shrink-0 items-center justify-center px-7 sm:px-10 lg:px-12 py-2"
        >
          <Image
            src={brand.src}
            alt={accessible ? `${brand.name} logo` : ""}
            width={brand.width}
            height={brand.height}
            loading="eager"
            unoptimized
            className={`${brand.heightClass} w-auto object-contain select-none transition-transform duration-200 hover:scale-[1.04]`}
          />
        </div>
      ))}
    </div>
  );
}

export function VendorStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Trusted hardware and network vendors"
      className="border-y border-slate-200 bg-white py-7 sm:py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-start sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-[#111827]">
              Trusted <span className="text-[#39236C]">Hardware</span> &amp;{" "}
              <span className="text-[#244BD7]">Network</span> Vendors
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              All products are sourced from reliable vendors
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            aria-label={paused ? "Resume vendor logo marquee" : "Pause vendor logo marquee"}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#244BD7] hover:text-[#244BD7] transition-colors cursor-pointer"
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

        {/* Seamless Infinite Marquee with Dual-Edge Fades */}
        <div className="vendor-marquee-shell relative w-full overflow-hidden py-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-white via-white/85 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-white via-white/85 to-transparent"
          />

          <div
            className="vendor-marquee-track items-center"
            data-paused={paused ? "true" : "false"}
          >
            {/* Half 1 (2 copies so width > 1920px viewport) */}
            <BrandGroup groupKey="a1" accessible />
            <BrandGroup groupKey="a2" />
            {/* Half 2 (exact mirror of Half 1 for seamless -50% loop) */}
            <BrandGroup groupKey="b1" />
            <BrandGroup groupKey="b2" />
          </div>
        </div>
      </div>
    </section>
  );
}
