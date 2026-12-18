"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { DRIVE_MODES, PAINT_FINISHES, WHEEL_DESIGNS } from "@/data/aurel";
import type { DriveModeId, PaintFinishId, WheelDesignId } from "@/types/hypercar";
import {
  createAirfoilWingGeometry,
  createCanopyGlassGeometry,
  createFenderArchGeometry,
  createHypercarCoreBodyGeometry,
  getForgedCarbonTexture,
} from "@/lib/three/carGeometry";
import { aurelMotionBus } from "@/lib/three/aurelMotionBus";
import { HypercarWheel } from "./parts/HypercarWheel";
import { AeroStreamlines } from "./parts/AeroStreamlines";

export interface AurelHypercarProps {
  paintId: PaintFinishId;
  wheelId: WheelDesignId;
  driveMode: DriveModeId;
  doorsOpen: boolean;
  aeroFlowActive: boolean;
  lightsOn: boolean;
  inspectMode: boolean;
  reducedMotion: boolean;
}

export function AurelHypercar({
  paintId,
  wheelId,
  driveMode,
  doorsOpen,
  aeroFlowActive,
  lightsOn,
  inspectMode,
  reducedMotion,
}: AurelHypercarProps) {
  const rootRef = useRef<THREE.Group>(null);
  const chassisHeightRef = useRef<THREE.Group>(null);
  const wingRef = useRef<THREE.Group>(null);
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);

  const paint = PAINT_FINISHES[paintId];
  const wheelSpec = WHEEL_DESIGNS[wheelId];
  const modeSpec = DRIVE_MODES[driveMode];
  const carbonTex = useMemo(() => getForgedCarbonTexture(), []);

  const geos = useMemo(
    () => ({
      coreBody: createHypercarCoreBodyGeometry(),
      fender: createFenderArchGeometry(),
      canopy: createCanopyGlassGeometry(),
      wing: createAirfoilWingGeometry(),
    }),
    []
  );

  useFrame((_, delta) => {
    const damp = Math.min(1, delta * 4.8);

    // Active ride height compression (0mm -> -22mm in Track Mode)
    if (chassisHeightRef.current) {
      const targetY = -(modeSpec.rideHeightDropMm / 1000) * 1.4;
      chassisHeightRef.current.position.y = THREE.MathUtils.lerp(
        chassisHeightRef.current.position.y,
        targetY,
        damp
      );
    }

    // Active Rear Wing hydraulic elevation & attack angle (0° -> 24°)
    if (wingRef.current) {
      const targetWingY = 0.88 + (modeSpec.wingAngleDeg / 24) * 0.16;
      const targetWingPitch = -(modeSpec.wingAngleDeg * Math.PI) / 180;
      wingRef.current.position.y = THREE.MathUtils.lerp(
        wingRef.current.position.y,
        targetWingY,
        damp
      );
      wingRef.current.rotation.z = THREE.MathUtils.lerp(
        wingRef.current.rotation.z,
        targetWingPitch,
        damp
      );
    }

    // Articulated dihedral butterfly doors
    const doorRotX = doorsOpen ? -0.68 : 0;
    const doorRotY = doorsOpen ? 0.25 : 0;
    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.x = THREE.MathUtils.lerp(
        leftDoorRef.current.rotation.x,
        doorRotX,
        damp
      );
      leftDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        leftDoorRef.current.rotation.y,
        -doorRotY,
        damp
      );
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.x = THREE.MathUtils.lerp(
        rightDoorRef.current.rotation.x,
        -doorRotX,
        damp
      );
      rightDoorRef.current.rotation.y = THREE.MathUtils.lerp(
        rightDoorRef.current.rotation.y,
        doorRotY,
        damp
      );
    }

    // Scroll choreography when not in free 360 orbit
    if (!rootRef.current || inspectMode) return;
    let targetYaw = -0.56 + aurelMotionBus.pointerX * 0.12;
    if (aurelMotionBus.stagePreset === "silhouette") {
      targetYaw = 0.02 + aurelMotionBus.pointerX * 0.1;
    } else if (aurelMotionBus.stagePreset === "cfd") {
      targetYaw = -0.28 + aurelMotionBus.pointerX * 0.08;
    } else if (aurelMotionBus.stagePreset === "configurator") {
      targetYaw = -2.35 + aurelMotionBus.pointerX * 0.12;
    }

    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      targetYaw,
      reducedMotion ? 1 : damp * 0.85
    );
  });

  const wheelPositions: Array<{ pos: [number, number, number]; left: boolean; rear: boolean }> = [
    { pos: [1.46, 0.35, 0.94], left: true, rear: false },
    { pos: [1.46, 0.35, -0.94], left: false, rear: false },
    { pos: [-1.46, 0.37, 0.97], left: true, rear: true },
    { pos: [-1.46, 0.37, -0.97], left: false, rear: true },
  ];

  return (
    <group ref={rootRef} position={[0, -0.15, 0]}>
      {/* Suspended Aero Monocoque & Body */}
      <group ref={chassisHeightRef}>
        {/* Main sculpted aerodynamic monocoque shell */}
        <mesh geometry={geos.coreBody} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={paint.color}
            metalness={paint.metalness}
            roughness={paint.roughness}
            clearcoat={paint.clearcoat}
            clearcoatRoughness={paint.clearcoatRoughness}
            bumpMap={paintId === "carbon" ? carbonTex : null}
            bumpScale={paintId === "carbon" ? 0.004 : 0}
          />
        </mesh>

        {/* Four Flared Aerodynamic Wheel-Arch Haunches */}
        {wheelPositions.map((w, idx) => (
          <mesh
            key={idx}
            geometry={geos.fender}
            position={[w.pos[0], 0.02, w.left ? 0.85 : -0.85]}
            scale={[1.04, w.rear ? 1.07 : 1.0, 1]}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color={paint.color}
              metalness={paint.metalness}
              roughness={paint.roughness}
              clearcoat={paint.clearcoat}
              clearcoatRoughness={paint.clearcoatRoughness}
            />
          </mesh>
        ))}

        {/* Teardrop Smoked Glass Canopy */}
        <mesh geometry={geos.canopy} castShadow>
          <meshPhysicalMaterial
            color="#0B0F17"
            metalness={0.2}
            roughness={0.05}
            clearcoat={1.0}
            clearcoatRoughness={0.04}
            reflectivity={1.0}
          />
        </mesh>

        {/* Articulated Left & Right Dihedral Doors */}
        <group ref={leftDoorRef} position={[0.68, 0.62, 0.84]}>
          <mesh position={[-0.45, -0.22, 0.06]} castShadow>
            <boxGeometry args={[1.18, 0.36, 0.09]} />
            <meshPhysicalMaterial
              color={paint.color}
              metalness={paint.metalness}
              roughness={paint.roughness}
              clearcoat={paint.clearcoat}
            />
          </mesh>
          <mesh position={[-0.42, -0.4, 0.08]}>
            <boxGeometry args={[1.28, 0.06, 0.14]} />
            <meshStandardMaterial map={carbonTex} color="#1A1D22" roughness={0.35} metalness={0.5} />
          </mesh>
        </group>

        <group ref={rightDoorRef} position={[0.68, 0.62, -0.84]}>
          <mesh position={[-0.45, -0.22, -0.06]} castShadow>
            <boxGeometry args={[1.18, 0.36, 0.09]} />
            <meshPhysicalMaterial
              color={paint.color}
              metalness={paint.metalness}
              roughness={paint.roughness}
              clearcoat={paint.clearcoat}
            />
          </mesh>
          <mesh position={[-0.42, -0.4, -0.08]}>
            <boxGeometry args={[1.28, 0.06, 0.14]} />
            <meshStandardMaterial map={carbonTex} color="#1A1D22" roughness={0.35} metalness={0.5} />
          </mesh>
        </group>

        {/* Exposed Forged Carbon Front Aero Splitter & Side Canards */}
        <mesh position={[2.22, 0.16, 0]} castShadow>
          <boxGeometry args={[0.56, 0.045, 1.98]} />
          <meshStandardMaterial map={carbonTex} color="#1B1E24" roughness={0.32} metalness={0.55} />
        </mesh>
        {[-0.99, 0.99].map((z, i) => (
          <mesh key={i} position={[2.2, 0.24, z]}>
            <boxGeometry args={[0.38, 0.14, 0.03]} />
            <meshStandardMaterial map={carbonTex} color="#1B1E24" roughness={0.3} metalness={0.55} />
          </mesh>
        ))}

        {/* Rear Venturi Diffuser 6-Fin Assembly */}
        <group position={[-2.18, 0.24, 0]}>
          <mesh>
            <boxGeometry args={[0.38, 0.14, 1.88]} />
            <meshStandardMaterial map={carbonTex} color="#16181D" roughness={0.34} metalness={0.52} />
          </mesh>
          {[-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].map((zPos, idx) => (
            <mesh key={idx} position={[-0.08, -0.02, zPos]}>
              <boxGeometry args={[0.32, 0.22, 0.026]} />
              <meshStandardMaterial color="#1A1D22" roughness={0.35} metalness={0.5} />
            </mesh>
          ))}
        </group>

        {/* Active Swan-Neck Rear Aero Wing */}
        <group ref={wingRef} position={[-2.2, 0.94, 0]}>
          <mesh geometry={geos.wing} castShadow>
            <meshStandardMaterial
              map={carbonTex}
              color="#1A1D22"
              roughness={0.28}
              metalness={0.62}
            />
          </mesh>
          {/* Left & Right Wing Endplates */}
          {[-0.95, 0.95].map((z, i) => (
            <mesh key={i} position={[0, -0.01, z]}>
              <boxGeometry args={[0.52, 0.22, 0.028]} />
              <meshStandardMaterial color="#191C22" roughness={0.32} metalness={0.6} />
            </mesh>
          ))}
          {/* Dual Top-Mounted Swan-Neck Pylons */}
          {[-0.48, 0.48].map((z, i) => (
            <mesh key={i} position={[0.14, -0.12, z]} rotation={[0, 0, -0.35]}>
              <boxGeometry args={[0.18, 0.28, 0.035]} />
              <meshStandardMaterial color="#252932" metalness={0.85} roughness={0.25} />
            </mesh>
          ))}
        </group>

        {/* Front Razor-Thin DRL LED Headlight Blades */}
        {[-0.68, 0.68].map((z, idx) => (
          <mesh key={idx} position={[2.24, 0.44, z]} rotation={[0, idx === 0 ? -0.22 : 0.22, -0.1]}>
            <boxGeometry args={[0.32, 0.024, 0.36]} />
            <meshStandardMaterial
              color="#FFFFFF"
              emissive="#E8F1FF"
              emissiveIntensity={lightsOn ? 3.2 : 0.3}
            />
          </mesh>
        ))}

        {/* Full-Width Rear Crimson Laser Taillight Blade */}
        <mesh position={[-2.35, 0.62, 0]}>
          <boxGeometry args={[0.04, 0.036, 1.78]} />
          <meshStandardMaterial
            color="#E12D39"
            emissive="#FF1E2E"
            emissiveIntensity={lightsOn ? 3.4 : 0.4}
          />
        </mesh>
      </group>

      {/* Four Independent Wheel & Carbon-Ceramic Brake Assemblies */}
      {wheelPositions.map((w, idx) => (
        <HypercarWheel
          key={idx}
          position={w.pos}
          isLeftSide={w.left}
          isRear={w.rear}
          wheelSpec={wheelSpec}
          reducedMotion={reducedMotion}
        />
      ))}

      {/* Real-Time 3D CFD Aerodynamic Airflow Streamlines */}
      <AeroStreamlines
        visible={aeroFlowActive}
        wingAngleDeg={modeSpec.wingAngleDeg}
        reducedMotion={reducedMotion}
      />

      {/* Architectural Concrete Studio Floor Disc */}
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[5.5, 64]} />
        <meshStandardMaterial color="#17191E" roughness={0.48} metalness={0.22} />
      </mesh>
      <mesh position={[0, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.4, 3.44, 72]} />
        <meshBasicMaterial color="#E12D39" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}
