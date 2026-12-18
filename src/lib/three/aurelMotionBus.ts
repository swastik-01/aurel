export interface AurelMotionState {
  scrollProgress: number;
  speedKmh: number;
  pointerX: number;
  pointerY: number;
  stagePreset: "hero" | "silhouette" | "cfd" | "configurator";
}

export const aurelMotionBus: AurelMotionState = {
  scrollProgress: 0,
  speedKmh: 280,
  pointerX: 0,
  pointerY: 0,
  stagePreset: "hero",
};
