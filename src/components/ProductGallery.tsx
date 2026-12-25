"use client";

import { useEffect, useState, TouchEvent } from "react";
import Image from "next/image";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { ProductImageItem, ProductVideo } from "@/data/products";

interface ProductGalleryProps {
  productName: string;
  gallery: ProductImageItem[];
  videos?: ProductVideo[];
}

export function ProductGallery({
  productName,
  gallery,
  videos = [],
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const totalImages = gallery.length;
  const activeImage = totalImages > 0 ? gallery[activeIndex] || gallery[0] : null;
  const activeVideo =
    activeVideoIndex !== null ? videos[activeVideoIndex] || null : null;

  function goPrev() {
    if (totalImages <= 1) return;
    setActiveVideoIndex(null);
    setZoomed(false);
    setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
  }

  function goNext() {
    if (totalImages <= 1) return;
    setActiveVideoIndex(null);
    setZoomed(false);
    setActiveIndex((prev) => (prev + 1) % totalImages);
  }

  function handleTouchStart(e: TouchEvent) {
    if (e.touches.length === 1) {
      setTouchStartX(e.touches[0].clientX);
    }
  }

  function handleTouchEnd(e: TouchEvent) {
    if (touchStartX === null || e.changedTouches.length === 0) return;
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goPrev();
      else goNext();
    }
    setTouchStartX(null);
  }

  useEffect(() => {
    if (!lightboxOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % totalImages);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, totalImages]);

  if (totalImages === 0 && videos.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-10 text-center aspect-square flex flex-col items-center justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500">
          <Camera className="h-7 w-7" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-[#10233F]">
          Product Photograph Pending
        </h2>
        <p className="mt-2 max-w-sm text-sm text-slate-600">
          No client photograph has been uploaded yet for {productName}. Contact Pragati Enterprises on WhatsApp or phone for current stock photos and sample confirmation.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main Media Frame */}
      <div
        className="relative aspect-square w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {activeVideo ? (
          <div className="relative h-full w-full bg-[#0A1629] flex flex-col items-center justify-center">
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
            <div className="absolute top-3 left-3 rounded-md bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-white">
              Client Video Demo (Muted)
            </div>
          </div>
        ) : activeImage ? (
          <div className="relative h-full w-full flex items-center justify-center p-4 sm:p-6">
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              className={`object-contain p-4 transition-transform duration-300 ${
                zoomed ? "scale-125 cursor-zoom-out" : "scale-100 cursor-zoom-in"
              }`}
              onClick={() => setZoomed((z) => !z)}
            />
          </div>
        ) : null}

        {/* Prev / Next Controls */}
        {totalImages > 1 && !activeVideo && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous product image"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#10233F] shadow-sm transition hover:bg-[#10233F] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next product image"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#10233F] shadow-sm transition hover:bg-[#10233F] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Zoom & Lightbox Controls */}
        {activeImage && !activeVideo && (
          <div className="absolute top-3 right-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-[#10233F] shadow-xs hover:bg-slate-100"
            >
              {zoomed ? (
                <ZoomOut className="h-4 w-4" />
              ) : (
                <ZoomIn className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open full-screen gallery view"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-[#10233F] shadow-xs hover:bg-slate-100"
            >
              <Expand className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Caption Bar */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="rounded-md bg-white/95 border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-[#10233F] shadow-xs truncate">
            {activeVideo ? activeVideo.title : activeImage?.caption}
          </span>
          {totalImages > 0 && !activeVideo && (
            <span className="shrink-0 rounded-md bg-[#10233F]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
              {activeIndex + 1} / {totalImages}
            </span>
          )}
        </div>
      </div>

      {/* Thumbnail Strip + Optional Video Switchers */}
      {(totalImages > 1 || videos.length > 0) && (
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
          {gallery.map((img, idx) => {
            const isSelected = activeVideoIndex === null && activeIndex === idx;
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => {
                  setActiveVideoIndex(null);
                  setZoomed(false);
                  setActiveIndex(idx);
                }}
                aria-label={`Select image ${idx + 1}: ${img.caption}`}
                className={`relative h-18 w-18 shrink-0 overflow-hidden rounded-lg border bg-[#F8FAFC] p-1 transition ${
                  isSelected
                    ? "border-[#1456D8] ring-2 ring-[#1456D8]/25"
                    : "border-slate-200 hover:border-slate-400"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="72px"
                  className="object-contain p-1"
                />
              </button>
            );
          })}

          {videos.map((vid, vIdx) => {
            const isSelected = activeVideoIndex === vIdx;
            return (
              <button
                key={vid.id}
                type="button"
                onClick={() => {
                  setZoomed(false);
                  setActiveVideoIndex(vIdx);
                }}
                aria-label={`Play video: ${vid.title}`}
                className={`relative h-18 w-24 shrink-0 overflow-hidden rounded-lg border bg-[#0A1629] transition ${
                  isSelected
                    ? "border-[#C79532] ring-2 ring-[#C79532]/35"
                    : "border-slate-300 hover:border-[#10233F]"
                }`}
              >
                <Image
                  src={vid.posterUrl}
                  alt={vid.title}
                  fill
                  sizes="96px"
                  className="object-contain opacity-80"
                />
                <span className="absolute inset-0 flex flex-col items-center justify-center bg-[#0A1629]/45 text-white">
                  <Film className="h-4 w-4 text-[#E5B85C]" />
                  <span className="mt-0.5 text-[10px] font-bold">Video</span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxOpen && activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} lightbox view`}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close gallery lightbox"
            className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>

          {totalImages > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image in lightbox"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image in lightbox"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div className="relative h-[78vh] w-full max-w-4xl rounded-xl bg-white p-4">
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              sizes="90vw"
              className="object-contain p-4"
            />
          </div>

          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-4 py-1.5 text-xs font-medium text-white">
            {activeImage.caption} ({activeIndex + 1} / {totalImages})
          </p>
        </div>
      )}
    </div>
  );
}
