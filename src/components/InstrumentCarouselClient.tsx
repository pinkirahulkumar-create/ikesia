"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";

export interface InstrumentSlide {
  src: StaticImageData;
  name: string;
  tag: string;
  objectPos?: string;
  fit?: "cover" | "contain";
  bgClass?: string;
}

export default function InstrumentCarouselClient({
  slides,
  intervalMs = 3500,
  overlayClass = "bg-gradient-to-r from-[#043622]/72 via-[#054E31]/48 to-[#065938]/22",
}: {
  slides: readonly InstrumentSlide[];
  intervalMs?: number;
  overlayClass?: string;
}) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [paused, slides.length, intervalMs]);

  const activeSlide = slides[idx];

  return (
    <>
      {/* Full-Bleed Sliding Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <div
          className="flex h-full w-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {slides.map((slide) => (
            <div
              key={slide.name + slide.tag}
              className={`relative h-full w-full shrink-0 ${slide.bgClass ?? ""}`}
            >
              <Image
                src={slide.src}
                alt={slide.name}
                priority
                className={`h-full w-full ${
                  slide.fit === "contain" ? "object-contain" : "object-cover"
                } ${slide.objectPos ?? "object-center"}`}
              />
            </div>
          ))}
        </div>
        <div className={`absolute inset-0 ${overlayClass}`} />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:56px_100%]" />
      </div>

      {/* Subtle Interactive Slide Indicator in Hero Bottom-Right */}
      {slides.length > 1 && (
        <div
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setPaused(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setPaused(false);
          }}
          className="hidden sm:flex items-center gap-3 absolute right-6 bottom-5 z-20 rounded-full bg-black/40 border border-white/15 px-3.5 py-1.5 backdrop-blur-sm text-xs text-white"
        >
          <span className="font-medium text-emerald-100/95">{activeSlide.name}</span>
          <div className="flex items-center gap-1.5">
            {slides.map((slide, i) => (
              <button
                key={slide.name + i}
                type="button"
                aria-label={`Show ${slide.name}`}
                onClick={() => setIdx(i)}
                className={`h-1.5 rounded-full transition-all cursor-pointer touch-manipulation ${
                  i === idx ? "w-5 bg-[#1CD276]" : "w-1.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
