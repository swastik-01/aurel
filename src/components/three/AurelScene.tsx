"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { AERO_ZONES } from "@/data/aurel";
import type {
  AeroZoneId,
  DriveModeId,
  PaintFinishId,
  WheelDesignId,
} from "@/types/hypercar";
import { aurelMotionBus } from "@/lib/three/aurelMotionBus";
import { AurelHypercar } from "./AurelHypercar";

export interface AurelSceneProps {
  paintId: PaintFinishId;
  wheelId: WheelDesignId;
  driveMode: DriveModeId;
  doorsOpen: boolean;
  aeroFlowActive: boolean;
  lightsOn: boolean;
  activeZoneId: AeroZoneId | null;
  inspectMode: boolean;
  reducedMotion: boolean;
  onContextLost: () => void;
}

function CameraChoreographer({
  activeZoneId,
  inspectMode,
}: {
  activeZoneId: AeroZoneId | null;
  inspectMode: boolean;
}) {
  const { camera } = useThree();
  const posVec = useRef(new THREE.Vector3(4.9, 1.55, 5.2));
  const targetVec = useRef(new THREE.Vector3(0, 0.45, 0));

  useFrame((_, delta) => {
    if (inspectMode) return;
    const damp = Math.min(1, delta * 3.6);
    const zone = activeZoneId ? AERO_ZONES.find((z) => z.id === activeZoneId) : null;

    if (zone && aurelMotionBus.stagePreset === "cfd") {
      posVec.current.set(...zone.cameraPosition);
      targetVec.current.set(...zone.cameraTarget);
    } else if (aurelMotionBus.stagePreset === "silhouette") {
      posVec.current.set(0.2, 1.35, 6.2);
      targetVec.current.set(0, 0.42, 0);
    } else if (aurelMotionBus.stagePreset === "configurator") {
      posVec.current.set(-4.6, 1.75, 4.9);
      targetVec.current.set(-0.2, 0.45, 0);
    } else {
      posVec.current.set(5.1, 1.48, 5.35);
      targetVec.current.set(0.15, 0.4, 0);
    }

    camera.position.lerp(posVec.current, damp);
    camera.lookAt(targetVec.current);
  });

  return null;
}

export default function AurelScene({
  paintId,
  wheelId,
  driveMode,
  doorsOpen,
  aeroFlowActive,
  lightsOn,
  activeZoneId,
  inspectMode,
  reducedMotion,
  onContextLost,
}: AurelSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      aurelMotionBus.pointerX = Math.max(
        -1,
        Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1)
      );
      aurelMotionBus.pointerY = Math.max(
        -1,
        Math.min(1, -(((e.clientY - rect.top) / rect.height) * 2 - 1))
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full select-none">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [5.1, 1.48, 5.35], fov: 30, near: 0.1, far: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (ev) => {
            ev.preventDefault();
            onContextLost();
          });
        }}
      >
        <ambientLight intensity={0.45} color="#EEF2F8" />
        <directionalLight position={[6, 8, 5]} intensity={2.6} color="#FFFFFF" />
        <directionalLight position={[-6, 3, -5]} intensity={1.4} color="#C8D6E8" />
        <pointLight position={[-3.5, 0.9, 0]} intensity={2.2} color="#E12D39" />

        {/* Procedural Wind-Tunnel Light-Strip Reflection Rig */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 6, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={4.0}
              color="#FFFFFF"
              scale={[14, 1.4, 1]}
              position={[0, 6, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.8}
              color="#DDE7F4"
              scale={[14, 1.1, 1]}
              position={[0, 5, 3.5]}
              rotation={[Math.PI / 2.2, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#E1E6EE"
              scale={[12, 2.5, 1]}
              position={[-6, 2, 0]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.2}
              color="#475060"
              scale={[12, 12, 1]}
              position={[0, -4, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            />
          </group>
        </Environment>

        <CameraChoreographer activeZoneId={activeZoneId} inspectMode={inspectMode} />

        <AurelHypercar
          paintId={paintId}
          wheelId={wheelId}
          driveMode={driveMode}
          doorsOpen={doorsOpen}
          aeroFlowActive={aeroFlowActive}
          lightsOn={lightsOn}
          inspectMode={inspectMode}
          reducedMotion={reducedMotion}
        />

        {inspectMode && (
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={4.0}
            maxDistance={9.2}
            maxPolarAngle={Math.PI * 0.49}
            enableDamping
            dampingFactor={0.07}
          />
        )}
      </Canvas>
    </div>
  );
}
