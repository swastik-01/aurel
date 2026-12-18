import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ENGINEERING_SPECS } from "@/data/aurel";

export const metadata: Metadata = {
  title: "Engineering",
  description:
    "Inside the AUREL V-01 900V structural carbon-fiber monocoque, quad axial-flux powertrain, and active ground-effect aerodynamics.",
};

export default function EngineeringPage() {
  return (
    <div className="bg-titanium text-charcoal">
      {/* Top Laboratory Header */}
      <section className="aero-grid-light px-4 pb-20 pt-28 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-crimson">
            Engineering Dossier // V-01
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            Structural battery.
            <span className="block text-silver-muted">Zero dead weight.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal/75">
            Rather than bolting heavy battery modules inside a separate chassis
            frame, the AUREL V-01 integrates a 120 kWh 900V silicon-doped cell
            matrix directly as the stressed floor of its forged T1100 carbon tub.
          </p>

          <div className="mt-8 border-l-4 border-crimson bg-titanium-panel p-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-crimson">
              Portfolio Concept Study Attribution
            </div>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-charcoal/80">
              AUREL Automotive is an original electric hypercar creative
              concept built to demonstrate interactive 3D automotive WebGL, CFD
              streamline simulation, and telemetry-driven UI engineering. All
              acceleration figures, downforce ratings, and allocation counts are
              illustrative engineering targets.
            </p>
          </div>
        </div>
      </section>

      {/* Exposed Chassis & Brake Macro Grid */}
      <section className="bg-charcoal px-4 py-20 text-titanium sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="border border-silver/15 bg-charcoal-elevated">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/aurel-chassis-carbon.jpg"
                alt="AUREL V-01 exposed forged carbon monocoque with 900V battery and titanium pushrods"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-crimson">
                01 // T1100 Carbon Monocoque
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase">
                Torsional Rigidity: 68,000 Nm/deg
              </h2>
              <p className="mt-2 text-sm text-silver-muted">
                Horizontal titanium pushrod dampers isolate high-frequency curb
                impacts directly into CNC aluminum bulkheads.
              </p>
            </div>
          </div>

          <div className="border border-silver/15 bg-charcoal-elevated">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/aurel-wheel-brake.jpg"
                alt="Forged turbine wheel and 410mm carbon ceramic brake disc with crimson caliper"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-crimson">
                02 // Regenerative + Ceramic Stopping
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase">
                1.9G Deceleration Blend
              </h2>
              <p className="mt-2 text-sm text-silver-muted">
                Up to 800 kW of axial-flux motor regeneration blends invisibly
                with 410 mm cross-drilled carbon-ceramic discs.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Spec Matrix */}
        <div className="mx-auto mt-16 max-w-[1440px]">
          <div className="flex flex-col justify-between gap-4 border-b border-silver/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-crimson">
                Complete Telemetry Sheet
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase">
                V-01 Concept Specifications
              </h2>
            </div>
            <Link
              href="/#wind-tunnel"
              className="inline-flex items-center gap-2 bg-crimson px-5 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-titanium hover:bg-titanium hover:text-charcoal"
            >
              <span>Inspect in 3D Wind Tunnel</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-px bg-silver/15 md:grid-cols-2">
            {ENGINEERING_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="flex items-center justify-between bg-charcoal p-5"
              >
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-crimson">
                    {spec.group}
                  </span>
                  <span className="mt-1 block font-mono text-xs uppercase text-silver-muted">
                    {spec.label}
                  </span>
                </div>
                <span className="text-right font-mono text-sm font-medium text-titanium">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
