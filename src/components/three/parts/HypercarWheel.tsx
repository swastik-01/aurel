"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { WheelDesignSpec } from "@/types/hypercar";
import { getBrakeRotorTexture } from "@/lib/three/carGeometry";
import { aurelMotionBus } from "@/lib/three/aurelMotionBus";

interface HypercarWheelProps {
  position: [number, number, number];
  isLeftSide: boolean;
  isRear?: boolean;
  wheelSpec: WheelDesignSpec;
  reducedMotion: boolean;
}

export function HypercarWheel({
  position,
  isLeftSide,
  isRear = false,
  wheelSpec,
  reducedMotion,
}: HypercarWheelProps) {
  const spinGroupRef = useRef<THREE.Group>(null);
  const rotorTex = useMemo(() => getBrakeRotorTexture(), []);

  const radius = isRear ? 0.37 : 0.35;
  const width = isRear ? 0.33 : 0.27;
  const sideSign = isLeftSide ? 1 : -1;

  const tireGeometry = useMemo(() => {
    const hw = width * 0.5;
    const pts = [
      new THREE.Vector2(radius * 0.72, -hw),
      new THREE.Vector2(radius * 0.96, -hw),
      new THREE.Vector2(radius, -hw * 0.78),
      new THREE.Vector2(radius, hw * 0.78),
      new THREE.Vector2(radius * 0.96, hw),
      new THREE.Vector2(radius * 0.72, hw),
      new THREE.Vector2(radius * 0.72, -hw),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, [radius, width]);

  const spokeAngles = useMemo(() => {
    return Array.from({ length: wheelSpec.spokeCount }, (_, i) => {
      return (i / wheelSpec.spokeCount) * Math.PI * 2;
    });
  }, [wheelSpec.spokeCount]);

  useFrame((_, delta) => {
    if (!spinGroupRef.current || reducedMotion) return;
    // Angular velocity proportional to simulated km/h (capped slightly for smooth visual readability)
    const visualRps = (aurelMotionBus.speedKmh / 412) * 14.0;
    spinGroupRef.current.rotation.z -= delta * visualRps;
  });

  return (
    <group position={position}>
      {/* Fixed 6-piston monoblock brake caliper (does not spin) */}
      <mesh
        position={[-0.14, 0.04, sideSign * (width * 0.08)]}
        rotation={[0, 0, -0.35]}
      >
        <boxGeometry args={[0.13, 0.21, 0.09]} />
        <meshStandardMaterial
          color={wheelSpec.caliperHex}
          metalness={0.82}
          roughness={0.22}
        />
      </mesh>

      {/* Rotating Tire, Barrel, Spokes & Cross-Drilled Ceramic Rotor */}
      <group ref={spinGroupRef}>
        {/* Radial rubber tire */}
        <mesh geometry={tireGeometry} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#16181D" roughness={0.78} metalness={0.08} />
        </mesh>

        {/* Outer forged metallic lip & inner barrel */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[radius * 0.74, radius * 0.74, width * 0.9, 36, 1, true]} />
          <meshStandardMaterial
            color={wheelSpec.finishHex}
            metalness={0.92}
            roughness={0.22}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Cross-drilled Carbon-Ceramic Brake Rotor */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, sideSign * (width * 0.04)]}>
          <cylinderGeometry args={[radius * 0.62, radius * 0.62, 0.025, 36]} />
          <meshStandardMaterial
            map={rotorTex}
            bumpMap={rotorTex}
            bumpScale={0.005}
            metalness={0.7}
            roughness={0.42}
          />
        </mesh>

        {/* Centerlock Hub Nut */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, sideSign * (width * 0.44)]}>
          <cylinderGeometry args={[0.068, 0.082, 0.045, 24]} />
          <meshStandardMaterial color="#E12D39" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Dynamic Rim Spokes */}
        {spokeAngles.map((ang, i) => {
          const zOut = sideSign * (width * 0.36);
          if (wheelSpec.id === "yspoke") {
            return (
              <group key={i} rotation={[0, 0, ang]}>
                <mesh position={[0.032, radius * 0.37, zOut]} rotation={[0, 0, -0.18]}>
                  <boxGeometry args={[0.022, radius * 0.64, 0.028]} />
                  <meshStandardMaterial
                    color={wheelSpec.finishHex}
                    metalness={0.95}
                    roughness={0.16}
                  />
                </mesh>
                <mesh position={[-0.032, radius * 0.37, zOut]} rotation={[0, 0, 0.18]}>
                  <boxGeometry args={[0.022, radius * 0.64, 0.028]} />
                  <meshStandardMaterial
                    color={wheelSpec.finishHex}
                    metalness={0.95}
                    roughness={0.16}
                  />
                </mesh>
              </group>
            );
          }

          return (
            <group key={i} rotation={[0, 0, ang]}>
              <mesh
                position={[0, radius * 0.38, zOut]}
                rotation={[0, 0, wheelSpec.id === "turbine" ? 0.28 * sideSign : 0]}
              >
                <boxGeometry
                  args={[wheelSpec.id === "turbine" ? 0.044 : 0.03, radius * 0.66, 0.028]}
                />
                <meshStandardMaterial
                  color={wheelSpec.finishHex}
                  metalness={0.92}
                  roughness={0.22}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}
