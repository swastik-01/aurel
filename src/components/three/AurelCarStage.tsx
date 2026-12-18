"use client";

import React, { Component, useState } from "react";
import dynamic from "next/dynamic";
import type {
  AeroZoneId,
  DriveModeId,
  PaintFinishId,
  WheelDesignId,
} from "@/types/hypercar";
import { usePrefersReducedMotion, useWebGLSupport } from "@/hooks/useDeviceCapabilities";
import { AurelFallbackStage } from "./AurelFallbackStage";

const AurelScene = dynamic(() => import("./AurelScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-charcoal">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin border-2 border-silver/20 border-t-crimson" />
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-silver">
          Initializing Wind Tunnel WebGL
        </span>
      </div>
    </div>
  ),
});

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export interface AurelCarStageProps {
  paintId: PaintFinishId;
  wheelId: WheelDesignId;
  driveMode: DriveModeId;
  doorsOpen: boolean;
  aeroFlowActive: boolean;
  lightsOn: boolean;
  activeZoneId: AeroZoneId | null;
  inspectMode: boolean;
  forceFallback?: boolean;
  onSelectZone?: (id: AeroZoneId) => void;
}

export function AurelCarStage({
  paintId,
  wheelId,
  driveMode,
  doorsOpen,
  aeroFlowActive,
  lightsOn,
  activeZoneId,
  inspectMode,
  forceFallback = false,
  onSelectZone,
}: AurelCarStageProps) {
  const webglReady = useWebGLSupport();
  const reducedMotion = usePrefersReducedMotion();
  const [contextLost, setContextLost] = useState(false);

  if (forceFallback || contextLost || webglReady === false) {
    return (
      <AurelFallbackStage
        paintId={paintId}
        driveMode={driveMode}
        aeroFlowActive={aeroFlowActive}
        activeZoneId={activeZoneId}
        reason={forceFallback ? "manual" : "no-webgl"}
        onSelectZone={onSelectZone}
      />
    );
  }

  if (webglReady === null) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-charcoal">
        <div className="h-9 w-9 animate-spin border-2 border-silver/20 border-t-crimson" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <WebGLErrorBoundary onError={() => setContextLost(true)}>
        <AurelScene
          paintId={paintId}
          wheelId={wheelId}
          driveMode={driveMode}
          doorsOpen={doorsOpen}
          aeroFlowActive={aeroFlowActive}
          lightsOn={lightsOn}
          activeZoneId={activeZoneId}
          inspectMode={inspectMode}
          reducedMotion={reducedMotion}
          onContextLost={() => setContextLost(true)}
        />
      </WebGLErrorBoundary>
    </div>
  );
}
