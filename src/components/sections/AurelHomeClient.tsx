"use client";

import { useState } from "react";
import type { DriveModeId, PaintFinishId, WheelDesignId } from "@/types/hypercar";
import { HypercarStageSection } from "@/components/sections/HypercarStageSection";
import { TelemetryLabSection } from "@/components/sections/TelemetryLabSection";
import { AutomotiveShowcaseSection } from "@/components/sections/AutomotiveShowcaseSection";
import { AllocationSection } from "@/components/sections/AllocationSection";

export function AurelHomeClient() {
  const [paintId, setPaintId] = useState<PaintFinishId>("quicksilver");
  const [wheelId, setWheelId] = useState<WheelDesignId>("turbine");
  const [driveMode, setDriveMode] = useState<DriveModeId>("AERO");

  return (
    <>
      <HypercarStageSection
        paintId={paintId}
        setPaintId={setPaintId}
        wheelId={wheelId}
        setWheelId={setWheelId}
        driveMode={driveMode}
        setDriveMode={setDriveMode}
      />
      <TelemetryLabSection driveMode={driveMode} setDriveMode={setDriveMode} />
      <AutomotiveShowcaseSection />
      <AllocationSection paintId={paintId} wheelId={wheelId} driveMode={driveMode} />
    </>
  );
}
