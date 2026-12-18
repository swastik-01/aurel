"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { aurelMotionBus } from "@/lib/three/aurelMotionBus";

interface AeroStreamlinesProps {
  visible: boolean;
  wingAngleDeg: number;
  reducedMotion: boolean;
}

const STREAM_COUNT = 11;
const PULSES_PER_STREAM = 5;

export function AeroStreamlines({
  visible,
  wingAngleDeg,
  reducedMotion,
}: AeroStreamlinesProps) {
  const pulseMeshRef = useRef<THREE.InstancedMesh>(null);
  const progressRef = useRef<number[]>(
    Array.from({ length: STREAM_COUNT * PULSES_PER_STREAM }, (_, i) => (i % PULSES_PER_STREAM) / PULSES_PER_STREAM)
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const curves = useMemo(() => {
    const zOffsets = [-0.84, -0.62, -0.4, -0.18, 0.0, 0.18, 0.4, 0.62, 0.84, -0.96, 0.96];
    const wingLift = 0.08 + (wingAngleDeg / 24) * 0.18;

    return zOffsets.map((z, idx) => {
      const isCenter = Math.abs(z) < 0.55;
      const peakY = isCenter ? 1.18 + (0.55 - Math.abs(z)) * 0.08 : 0.86;
      const sideFlare = idx >= 9 ? Math.sign(z) * 0.14 : 0;

      return new THREE.CatmullRomCurve3([
        new THREE.Vector3(3.7, 0.28, z * 0.72),
        new THREE.Vector3(2.3, 0.46, z * 0.88 + sideFlare * 0.4),
        new THREE.Vector3(1.15, isCenter ? 0.82 : 0.76, z + sideFlare),
        new THREE.Vector3(-0.15, peakY, z * 0.94 + sideFlare),
        new THREE.Vector3(-1.35, isCenter ? 0.94 : 0.86, z * 0.96),
        new THREE.Vector3(-2.35, 0.98 + wingLift, z * 0.92),
        new THREE.Vector3(-3.8, 1.06 + wingLift * 1.45, z * 0.88),
      ]);
    });
  }, [wingAngleDeg]);

  const tubeGeometries = useMemo(
    () => curves.map((curve) => new THREE.TubeGeometry(curve, 44, 0.0042, 6, false)),
    [curves]
  );

  useFrame((_, delta) => {
    if (!visible || !pulseMeshRef.current) return;

    const velocityFactor = reducedMotion
      ? 0.05
      : 0.28 + (aurelMotionBus.speedKmh / 412) * 1.15;

    let idx = 0;
    for (let s = 0; s < STREAM_COUNT; s++) {
      const curve = curves[s];
      for (let p = 0; p < PULSES_PER_STREAM; p++) {
        progressRef.current[idx] =
          (progressRef.current[idx] + delta * velocityFactor) % 1;
        const u = progressRef.current[idx];
        const point = curve.getPointAt(u);
        const tangent = curve.getTangentAt(u);

        dummy.position.copy(point);
        dummy.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), tangent);
        const scaleLen = 0.2 + (aurelMotionBus.speedKmh / 412) * 0.26;
        dummy.scale.set(scaleLen, 1, 1);
        dummy.updateMatrix();

        pulseMeshRef.current.setMatrixAt(idx, dummy.matrix);
        idx++;
      }
    }
    pulseMeshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!visible) return null;

  return (
    <group>
      {/* Subtle thin laminar guide tubes */}
      {tubeGeometries.map((geo, i) => (
        <mesh key={i} geometry={geo}>
          <meshBasicMaterial
            color={i % 3 === 0 ? "#E12D39" : "#94A3B8"}
            transparent
            opacity={0.22}
          />
        </mesh>
      ))}

      {/* High-velocity glowing airflow pulses */}
      <instancedMesh
        ref={pulseMeshRef}
        args={[undefined, undefined, STREAM_COUNT * PULSES_PER_STREAM]}
      >
        <boxGeometry args={[0.38, 0.014, 0.014]} />
        <meshBasicMaterial color="#E12D39" transparent opacity={0.85} />
      </instancedMesh>
    </group>
  );
}
