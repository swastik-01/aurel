"use client";

import Image from "next/image";
import { AERO_ZONES, DRIVE_MODES, PAINT_FINISHES } from "@/data/aurel";
import type { AeroZoneId, DriveModeId, PaintFinishId } from "@/types/hypercar";

interface AurelFallbackStageProps {
  paintId: PaintFinishId;
  driveMode: DriveModeId;
  aeroFlowActive: boolean;
  activeZoneId: AeroZoneId | null;
  reason?: "no-webgl" | "manual";
  onSelectZone?: (id: AeroZoneId) => void;
}

export function AurelFallbackStage({
  paintId,
  driveMode,
  aeroFlowActive,
  activeZoneId,
  reason = "manual",
  onSelectZone,
}: AurelFallbackStageProps) {
  const paint = PAINT_FINISHES[paintId];
  const mode = DRIVE_MODES[driveMode];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-charcoal">
      <Image
        src={aeroFlowActive ? "/images/aurel-aero-windtunnel.jpg" : "/images/aurel-hero-silver.jpg"}
        alt="AUREL V-01 Electric Hypercar studio render"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 65vw"
        className="object-cover opacity-85 transition-all duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />

      {/* Interactive Zone Callout Strip */}
      <div className="relative z-10 mt-auto flex w-full flex-col gap-2 px-5 pb-16 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-silver">
          <span>
            {paint.name} · {mode.label} ({mode.dragCd})
          </span>
          <span className="text-crimson">
            {reason === "no-webgl" ? "Studio Render Fallback" : "2D Wind Tunnel Plate"}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
          {AERO_ZONES.map((zone) => {
            const active = activeZoneId === zone.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onSelectZone?.(zone.id)}
                className={`border px-3 py-2 text-left transition-colors ${
                  active
                    ? "border-crimson bg-charcoal text-titanium"
                    : "border-silver/20 bg-charcoal/75 text-silver hover:border-silver/50"
                }`}
              >
                <div className="font-mono text-[9px] text-crimson">{zone.index}</div>
                <div className="truncate font-display text-xs uppercase">{zone.name}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
