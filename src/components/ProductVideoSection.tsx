"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, X } from "lucide-react";
import type { ProductVideo } from "@/data/products";

export function ProductVideoSection({
  videos,
  compact = false,
}: {
  videos: ProductVideo[];
  compact?: boolean;
}) {
  const [activeVideo, setActiveVideo] = useState<ProductVideo | null>(null);

  return (
    <div>
      <div
        className={`grid gap-6 ${
          compact
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {videos.map((video) => (
          <article
            key={video.id}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(video)}
              aria-label={`Play ${video.title} video demo`}
              className="group relative aspect-[4/3] w-full overflow-hidden bg-[#0A1629] text-left"
            >
              <Image
                src={video.posterUrl}
                alt={video.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-slate-950/35 transition group-hover:bg-slate-950/20">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C79532] text-[#0A1629] shadow-lg transition-transform group-hover:scale-105">
                  <Play className="h-5 w-5 fill-current ml-0.5" />
                </span>
              </span>
              <span className="absolute bottom-2.5 left-2.5 rounded bg-black/75 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                Muted Product Video
              </span>
            </button>

            <div className="flex flex-1 flex-col p-4">
              <h3 className="text-base font-bold text-[#10233F]">
                {video.title}
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
                {video.description}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="text-xs font-bold text-[#10233F] hover:text-[#1456D8]"
                >
                  Watch Demo
                </button>
                {video.relatedProductSlug && (
                  <Link
                    href={`/products/${video.relatedProductSlug}/`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1456D8] hover:text-[#10233F]"
                  >
                    Product Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
        >
          <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-700 bg-[#0A1629] shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 text-white">
              <div>
                <p className="text-sm font-bold">{activeVideo.title}</p>
                <p className="text-xs text-slate-400">
                  Original Inspection Footage • Audio Muted
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <video
                key={activeVideo.id}
                controls
                muted
                autoPlay
                playsInline
                poster={activeVideo.posterUrl}
                className="h-full w-full object-contain"
              >
                <source src={activeVideo.videoUrl} type="video/mp4" />
                Your browser does not support embedded MP4 playback.
              </video>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
