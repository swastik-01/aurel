"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GALLERY_FRAMES } from "@/data/aurel";

export function AutomotiveShowcaseSection() {
  const featured = GALLERY_FRAMES.slice(1, 5);

  return (
    <section className="bg-charcoal px-4 py-24 text-titanium sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1520px]">
        <div className="flex flex-col justify-between gap-6 border-b border-silver/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-crimson">
              Chapter 04 · Materiality & Track Studies
            </div>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[1.0] tracking-tight sm:text-6xl">
              Forged carbon.
              <span className="block text-silver-muted">Machined titanium.</span>
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 border border-silver/30 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-titanium transition-colors hover:border-crimson hover:bg-crimson"
          >
            <span>Open Studio Archive</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featured.map((frame) => (
            <article
              key={frame.id}
              className="group overflow-hidden border border-silver/15 bg-charcoal-elevated"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={frame.image}
                  alt={frame.imageAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 bg-charcoal/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-crimson backdrop-blur-sm">
                  {frame.code} · {frame.environment}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-titanium">
                  {frame.title}
                </h3>
                <p className="mt-1.5 text-sm text-silver-muted">{frame.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
