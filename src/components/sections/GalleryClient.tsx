"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { GALLERY_FRAMES } from "@/data/aurel";
import type { GalleryFrame } from "@/types/hypercar";

const FILTERS: Array<GalleryFrame["environment"] | "All"> = [
  "All",
  "Daylight Studio",
  "Wind Tunnel",
  "Track Chamber",
];

export function GalleryClient() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selectedFrame, setSelectedFrame] = useState<GalleryFrame | null>(null);

  const visibleFrames =
    filter === "All"
      ? GALLERY_FRAMES
      : GALLERY_FRAMES.filter((f) => f.environment === filter);

  return (
    <div className="min-h-screen bg-charcoal px-4 pb-24 pt-28 text-titanium sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1520px]">
        <div className="border-b border-silver/15 pb-10">
          <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-crimson">
            Studio Archive // V-01
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-6xl">
            Photographic Studies
          </h1>

          <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by environment">
            {FILTERS.map((env) => (
              <button
                key={env}
                type="button"
                onClick={() => setFilter(env)}
                aria-pressed={filter === env}
                className={`border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  filter === env
                    ? "border-crimson bg-crimson text-titanium"
                    : "border-silver/20 bg-charcoal-elevated text-silver hover:border-silver/50"
                }`}
              >
                {env}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleFrames.map((frame) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => setSelectedFrame(frame)}
              className="group flex flex-col overflow-hidden border border-silver/15 bg-charcoal-elevated text-left transition-colors hover:border-crimson"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={frame.image}
                  alt={frame.imageAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 32vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-crimson">
                  {frame.code} · {frame.environment}
                </div>
                <h2 className="mt-1.5 font-display text-lg font-bold uppercase text-titanium">
                  {frame.title}
                </h2>
                <p className="mt-1 text-xs text-silver-muted">{frame.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedFrame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedFrame.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-md sm:p-8"
        >
          <div className="relative w-full max-w-5xl border border-silver/25 bg-charcoal-elevated">
            <div className="flex items-center justify-between border-b border-silver/15 px-5 py-3">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-titanium">
                {selectedFrame.code} — {selectedFrame.title}
              </div>
              <button
                type="button"
                onClick={() => setSelectedFrame(null)}
                aria-label="Close lightbox"
                className="inline-flex h-8 w-8 items-center justify-center border border-silver/25 text-silver hover:border-crimson hover:text-titanium"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-[16/9] w-full bg-charcoal">
              <Image
                src={selectedFrame.image}
                alt={selectedFrame.imageAlt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="px-5 py-3 font-mono text-xs text-silver">
              {selectedFrame.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
