export type PaintFinishId = "quicksilver" | "glacier" | "carbon" | "slate";
export type WheelDesignId = "turbine" | "yspoke" | "track";
export type DriveModeId = "SILENT" | "AERO" | "TRACK";
export type AeroZoneId =
  | "splitter"
  | "canopy"
  | "diffuser"
  | "doors"
  | "wing";

export interface PaintFinishSpec {
  id: PaintFinishId;
  name: string;
  code: string;
  finishType: string;
  color: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  swatchHex: string;
  notes: string;
}

export interface WheelDesignSpec {
  id: WheelDesignId;
  name: string;
  diameter: string;
  massSaving: string;
  spokeCount: number;
  finishHex: string;
  caliperHex: string;
}

export interface DriveModeSpec {
  id: DriveModeId;
  label: string;
  powerPs: number;
  dragCd: string;
  peakDownforceKg: number;
  wingAngleDeg: number;
  rideHeightDropMm: number;
  summary: string;
}

export interface AeroZoneSpec {
  id: AeroZoneId;
  index: string;
  name: string;
  metric: string;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  description: string;
}

export interface GalleryFrame {
  id: string;
  code: string;
  title: string;
  caption: string;
  environment: "Daylight Studio" | "Wind Tunnel" | "Track Chamber";
  image: string;
  imageAlt: string;
}
