"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const LINKS = [
  { code: "01", label: "Wind Tunnel 3D", href: "/#wind-tunnel" },
  { code: "02", label: "Telemetry Lab", href: "/#telemetry" },
  { code: "03", label: "Engineering", href: "/engineering" },
  { code: "04", label: "Gallery", href: "/gallery" },
];

export function CockpitHudNav() {
  const pathname = usePathname();
  const [deckOpen, setDeckOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDeckOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-charcoal/12 bg-titanium/92 backdrop-blur-md"
            : "border-b border-transparent bg-titanium/75 backdrop-blur-xs"
        }`}
      >
        <div className="mx-auto flex max-w-[1520px] items-center justify-between px-4 py-3.5 sm:px-8">
          {/* Brand Monogram */}
          <Link href="/" className="flex items-center gap-3" aria-label="AUREL Home">
            <span className="inline-flex h-7 w-7 items-center justify-center bg-charcoal font-display text-xs font-bold tracking-widest text-titanium">
              A
            </span>
            <div>
              <div className="font-display text-lg font-bold tracking-[0.28em] text-charcoal">
                AUREL
              </div>
              <div className="font-mono text-[9px] uppercase tracking-[0.24em] text-silver-muted">
                V-01 // 900V CONCEPT
              </div>
            </div>
          </Link>

          {/* Compact Desktop Telemetry Bar */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
            {LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-baseline gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                    active
                      ? "text-crimson font-medium"
                      : "text-charcoal/75 hover:text-charcoal"
                  }`}
                >
                  <span className="text-[9px] text-crimson">{item.code}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Action Pill & Mobile Deck Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 border border-charcoal/15 bg-titanium-panel px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-charcoal sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
              <span>1,980 PS READY</span>
            </div>

            <Link
              href="/#reserve"
              className="hidden items-center gap-1.5 bg-charcoal px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-titanium transition-colors hover:bg-crimson sm:inline-flex"
            >
              <span>Reserve</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setDeckOpen((v) => !v)}
              aria-expanded={deckOpen}
              aria-controls="aurel-command-deck"
              aria-label={deckOpen ? "Close Command Deck" : "Open Command Deck"}
              className="inline-flex h-9 w-9 items-center justify-center border border-charcoal/20 bg-titanium text-charcoal hover:border-charcoal lg:hidden"
            >
              {deckOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Command Deck Drawer */}
      <AnimatePresence>
        {deckOpen && (
          <motion.div
            id="aurel-command-deck"
            role="dialog"
            aria-modal="true"
            aria-label="AUREL Navigation Command Deck"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-charcoal px-6 pb-10 pt-24 text-titanium lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDeckOpen(false)}
                  className="flex items-baseline justify-between border-b border-silver/15 pb-4"
                >
                  <span className="font-display text-2xl font-bold uppercase tracking-wider">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-crimson">{item.code}</span>
                </Link>
              ))}
              <Link
                href="/#reserve"
                onClick={() => setDeckOpen(false)}
                className="flex items-baseline justify-between border-b border-silver/15 pb-4 text-crimson"
              >
                <span className="font-display text-2xl font-bold uppercase tracking-wider">
                  Allocation Build
                </span>
                <span className="font-mono text-xs">05</span>
              </Link>
            </nav>

            <div className="border-t border-silver/15 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-silver-muted">
              AUREL V-01 — Original Electric Hypercar Portfolio Concept
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
