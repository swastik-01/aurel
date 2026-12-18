"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  DoorOpen,
  Eye,
  Gauge,
  Lightbulb,
  Wind,
} from "lucide-react";
import {
  AERO_ZONES,
  DRIVE_MODES,
  PAINT_FINISHES,
  WHEEL_DESIGNS,
} from "@/data/aurel";
import type {
  AeroZoneId,
  DriveModeId,
  PaintFinishId,
  WheelDesignId,
} from "@/types/hypercar";
import { usePrefersReducedMotion } from "@/hooks/useDeviceCapabilities";
import { aurelMotionBus } from "@/lib/three/aurelMotionBus";
import { AurelCarStage } from "@/components/three/AurelCarStage";

gsap.registerPlugin(ScrollTrigger);

interface HypercarStageSectionProps {
  paintId: PaintFinishId;
  setPaintId: (id: PaintFinishId) => void;
  wheelId: WheelDesignId;
  setWheelId: (id: WheelDesignId) => void;
  driveMode: DriveModeId;
  setDriveMode: (id: DriveModeId) => void;
}

export function HypercarStageSection({
  paintId,
  setPaintId,
  wheelId,
  setWheelId,
  driveMode,
  setDriveMode,
}: HypercarStageSectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const tunnelRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [speedKmh, setSpeedKmh] = useState(280);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [aeroFlowActive, setAeroFlowActive] = useState(true);
  const [lightsOn, setLightsOn] = useState(true);
  const [inspectMode, setInspectMode] = useState(false);
  const [forceFallback, setForceFallback] = useState(false);
  const [activeZoneId, setActiveZoneId] = useState<AeroZoneId | null>("wing");

  const activePaint = PAINT_FINISHES[paintId];
  const activeWheel = WHEEL_DESIGNS[wheelId];
  const activeMode = DRIVE_MODES[driveMode];
  const activeZone = AERO_ZONES.find((z) => z.id === activeZoneId) ?? AERO_ZONES[3];

  useEffect(() => {
    aurelMotionBus.speedKmh = speedKmh;
  }, [speedKmh]);

  useEffect(() => {
    if (reducedMotion || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".aurel-hero-line", {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
      });

      if (tunnelRef.current) {
        ScrollTrigger.create({
          trigger: tunnelRef.current,
          start: "top 65%",
          end: "bottom center",
          onEnter: () => {
            aurelMotionBus.stagePreset = "cfd";
          },
          onLeaveBack: () => {
            aurelMotionBus.stagePreset = "hero";
          },
        });
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToTunnel = () => {
    document
      .getElementById("wind-tunnel")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <div ref={wrapperRef}>
      {/* CHAPTER 01 — FULL-SCREEN DAYLIGHT MONOLITH INTRODUCTION */}
      <section
        id="intro"
        className="aero-grid-light relative flex min-h-screen flex-col justify-between bg-titanium px-4 pb-10 pt-24 text-charcoal sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex w-full max-w-[1520px] flex-1 flex-col justify-between gap-8">
          {/* Top Kinetic Headline Block */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="aurel-hero-line inline-flex items-center gap-2 border border-charcoal/15 bg-titanium-panel px-3 py-1 font-mono text-[10px] uppercase tracking-[0.26em] text-charcoal">
                <span className="h-1.5 w-1.5 bg-crimson" />
                <span>AUREL V-01 · ELECTRIC HYPERCAR</span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(1.85rem,7.2vw,5.1rem)] font-extrabold uppercase leading-[0.94] tracking-tight text-charcoal">
                <span className="aurel-hero-line block">The future</span>
                <span className="aurel-hero-line block">does not wait</span>
                <span className="aurel-hero-line block text-silver-muted">
                  for permission.
                </span>
              </h1>
            </div>

            <div className="aurel-hero-line flex flex-col items-start gap-4 lg:col-span-4 lg:items-end lg:text-right">
              <p className="max-w-sm text-sm leading-relaxed text-charcoal/75">
                Quad axial-flux electric motors inside a 1,690 kg forged carbon
                monocoque. Active Venturi aerodynamics shaped strictly by wind
                tunnel velocity.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={scrollToTunnel}
                  className="inline-flex items-center gap-2 bg-charcoal px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-titanium transition-colors hover:bg-crimson"
                >
                  <span>Enter 3D Wind Tunnel</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <Link
                  href="/engineering"
                  className="inline-flex items-center gap-2 border border-charcoal/25 bg-titanium px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-charcoal transition-colors hover:border-charcoal"
                >
                  <span>Architecture</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Full-Bleed Architectural Concrete Studio Frame + Docked Telemetry Strip */}
          <div className="w-full border border-charcoal/15 bg-charcoal">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-charcoal lg:aspect-[21/9]">
              <Image
                src="/images/aurel-hero-silver.jpg"
                alt="AUREL V-01 electric hypercar inside daylight concrete studio"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 95vw"
                className="object-cover"
              />
            </div>

            {/* Bottom Kinetic Spec Bar */}
            <div className="grid grid-cols-2 gap-4 border-t border-silver/15 bg-charcoal px-5 py-4 font-mono text-titanium sm:grid-cols-4 sm:px-8">
              <div>
                <span className="block text-[9px] uppercase tracking-[0.22em] text-silver">
                  Output
                </span>
                <span className="mt-0.5 block text-sm font-semibold tabular-nums sm:text-base">
                  1,980 PS
                </span>
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-[0.22em] text-silver">
                  0 – 100 km/h
                </span>
                <span className="mt-0.5 block text-sm font-semibold tabular-nums sm:text-base">
                  1.78 SEC
                </span>
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-[0.22em] text-silver">
                  V-Max
                </span>
                <span className="mt-0.5 block text-sm font-semibold tabular-nums sm:text-base">
                  412 KM/H
                </span>
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-[0.22em] text-silver">
                  Peak Aero Load
                </span>
                <span className="mt-0.5 block text-sm font-semibold tabular-nums text-crimson sm:text-base">
                  840 KG
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 02 & 03 — 3D WIND TUNNEL, CFD STREAMLINES & CONFIGURATOR */}
      <section
        id="wind-tunnel"
        ref={tunnelRef}
        className="aero-grid-dark relative bg-charcoal px-4 py-20 text-titanium sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-[1520px]">
          {/* Section Header */}
          <div className="flex flex-col justify-between gap-6 border-b border-silver/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-crimson">
                Chapter 02 · Interactive 3D Wind Tunnel & Configurator
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight sm:text-5xl">
                Sculpted by airflow.
                <span className="block text-silver-muted">Configured in real time.</span>
              </h2>
            </div>

            {/* Quick 3D Cockpit Toggles */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setInspectMode((v) => !v)}
                aria-pressed={inspectMode}
                className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  inspectMode
                    ? "border-crimson bg-crimson text-titanium"
                    : "border-silver/25 bg-charcoal-elevated text-silver hover:border-silver"
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                <span>{inspectMode ? "360° Orbit On" : "360° Orbit"}</span>
              </button>

              <button
                type="button"
                onClick={() => setAeroFlowActive((v) => !v)}
                aria-pressed={aeroFlowActive}
                className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  aeroFlowActive
                    ? "border-crimson bg-crimson/20 text-titanium"
                    : "border-silver/25 bg-charcoal-elevated text-silver hover:border-silver"
                }`}
              >
                <Wind className="h-3.5 w-3.5 text-crimson" />
                <span>CFD Airflow {aeroFlowActive ? "On" : "Off"}</span>
              </button>

              <button
                type="button"
                onClick={() => setDoorsOpen((v) => !v)}
                aria-pressed={doorsOpen}
                className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  doorsOpen
                    ? "border-titanium bg-titanium text-charcoal"
                    : "border-silver/25 bg-charcoal-elevated text-silver hover:border-silver"
                }`}
              >
                <DoorOpen className="h-3.5 w-3.5" />
                <span>{doorsOpen ? "Close Doors" : "Open Doors"}</span>
              </button>

              <button
                type="button"
                onClick={() => setLightsOn((v) => !v)}
                aria-pressed={lightsOn}
                className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  lightsOn
                    ? "border-silver/60 bg-charcoal-elevated text-titanium"
                    : "border-silver/20 bg-charcoal text-silver-muted"
                }`}
              >
                <Lightbulb className="h-3.5 w-3.5" />
                <span>LED Blades</span>
              </button>

              <button
                type="button"
                onClick={() => setForceFallback((v) => !v)}
                aria-pressed={forceFallback}
                className="inline-flex items-center gap-2 border border-silver/20 bg-charcoal-elevated px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-silver-muted hover:text-titanium"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>{forceFallback ? "3D WebGL" : "2D Blueprint"}</span>
              </button>
            </div>
          </div>

          {/* Unobstructed 3D Car Stage + Adjacent Telemetry & Paint Console */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left 3D Hypercar Viewport (8 cols) */}
            <div className="lg:col-span-8">
              <div className="relative h-[440px] w-full overflow-hidden border border-silver/15 bg-[#0D0F13] sm:h-[540px] lg:h-[620px]">
                <AurelCarStage
                  paintId={paintId}
                  wheelId={wheelId}
                  driveMode={driveMode}
                  doorsOpen={doorsOpen}
                  aeroFlowActive={aeroFlowActive}
                  lightsOn={lightsOn}
                  activeZoneId={activeZoneId}
                  inspectMode={inspectMode}
                  forceFallback={forceFallback}
                  onSelectZone={setActiveZoneId}
                />

                {/* Top-Left Live Mode Telemetry Tag */}
                <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-3 border border-silver/20 bg-charcoal/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-silver backdrop-blur-sm">
                  <span className="text-crimson">{activeMode.label}</span>
                  <span>·</span>
                  <span>Wing {activeMode.wingAngleDeg}°</span>
                  <span>·</span>
                  <span>{activeMode.dragCd}</span>
                </div>

                {inspectMode && (
                  <div className="pointer-events-none absolute bottom-4 right-4 border border-crimson/50 bg-charcoal/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-titanium">
                    Drag 360° · Scroll to Zoom
                  </div>
                )}
              </div>

              {/* 5 Interactive Aero Inspection Zones Strip */}
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {AERO_ZONES.map((zone) => {
                  const selected = activeZoneId === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => {
                        setInspectMode(false);
                        aurelMotionBus.stagePreset = "cfd";
                        setActiveZoneId(zone.id);
                      }}
                      className={`border p-3 text-left transition-colors ${
                        selected
                          ? "border-crimson bg-charcoal-elevated text-titanium"
                          : "border-silver/15 bg-charcoal text-silver-muted hover:border-silver/40 hover:text-silver"
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[9px] text-crimson">
                        <span>{zone.index}</span>
                        <span>{zone.metric.split(" ")[0]}</span>
                      </div>
                      <div className="mt-1 truncate font-display text-xs font-semibold uppercase tracking-wide text-titanium">
                        {zone.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Configurator & Aerodynamic Telemetry Panel (4 cols) */}
            <div className="flex flex-col justify-between border border-silver/15 bg-charcoal-elevated p-6 lg:col-span-4">
              <div>
                {/* Drive Mode Active Wing Selector */}
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-silver-muted">
                    <span>Active Aerodynamics Mode</span>
                    <span className="text-crimson">{activeMode.powerPs} PS</span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {(Object.keys(DRIVE_MODES) as DriveModeId[]).map((mId) => {
                      const active = driveMode === mId;
                      return (
                        <button
                          key={mId}
                          type="button"
                          onClick={() => setDriveMode(mId)}
                          aria-pressed={active}
                          className={`border py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                            active
                              ? "border-crimson bg-crimson text-titanium"
                              : "border-silver/20 bg-charcoal text-silver hover:border-silver/50"
                          }`}
                        >
                          {mId}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-silver">
                    {activeMode.summary}
                  </p>
                </div>

                {/* Wind Tunnel Velocity Slider */}
                <div className="mt-6 border-t border-silver/15 pt-5">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                    <label
                      htmlFor="wind-speed-range"
                      className="inline-flex items-center gap-1.5 text-silver-muted"
                    >
                      <Gauge className="h-3.5 w-3.5 text-crimson" /> Tunnel Speed
                    </label>
                    <span className="tabular-nums text-titanium">
                      {speedKmh} KM/H
                    </span>
                  </div>
                  <input
                    id="wind-speed-range"
                    type="range"
                    min={0}
                    max={412}
                    value={speedKmh}
                    onChange={(e) => setSpeedKmh(Number(e.target.value))}
                    className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none bg-silver/20 accent-crimson"
                  />
                </div>

                {/* Exterior Metallic Paint Configurator */}
                <div className="mt-6 border-t border-silver/15 pt-5">
                  <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                    <span className="text-silver-muted">Body Finish</span>
                    <span className="text-titanium">{activePaint.code}</span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {Object.values(PAINT_FINISHES).map((finish) => {
                      const active = finish.id === paintId;
                      return (
                        <button
                          key={finish.id}
                          type="button"
                          onClick={() => setPaintId(finish.id)}
                          aria-pressed={active}
                          className={`flex items-center gap-2.5 border p-2.5 text-left transition-colors ${
                            active
                              ? "border-crimson bg-charcoal text-titanium"
                              : "border-silver/15 bg-charcoal/50 text-silver hover:border-silver/45"
                          }`}
                        >
                          <span
                            className="h-4 w-4 shrink-0 border border-silver/40"
                            style={{ backgroundColor: finish.swatchHex }}
                          />
                          <span className="truncate font-mono text-[10px] uppercase">
                            {finish.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-[11px] text-silver-muted">
                    {activePaint.notes}
                  </p>
                </div>

                {/* Forged Wheel Design Selector */}
                <div className="mt-6 border-t border-silver/15 pt-5">
                  <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                    <span className="text-silver-muted">Forged Rim Spec</span>
                    <span className="text-crimson">{activeWheel.massSaving}</span>
                  </div>
                  <div className="mt-2.5 flex flex-col gap-2">
                    {Object.values(WHEEL_DESIGNS).map((wheel) => {
                      const active = wheel.id === wheelId;
                      return (
                        <button
                          key={wheel.id}
                          type="button"
                          onClick={() => setWheelId(wheel.id)}
                          aria-pressed={active}
                          className={`flex items-center justify-between border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                            active
                              ? "border-crimson bg-charcoal text-titanium"
                              : "border-silver/15 bg-charcoal/40 text-silver hover:border-silver/45"
                          }`}
                        >
                          <span>{wheel.name}</span>
                          <span className="text-silver-muted">{wheel.diameter}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Active Aero Zone Detail Card */}
              <div className="mt-6 border border-crimson/35 bg-charcoal p-4">
                <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-crimson">
                  <span>
                    {activeZone.index} {"//"} {activeZone.name}
                  </span>
                  <span>{activeZone.metric}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-silver">
                  {activeZone.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
