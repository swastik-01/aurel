import * as THREE from "three";

let forgedCarbonCache: THREE.CanvasTexture | null = null;
let rotorDrillCache: THREE.CanvasTexture | null = null;

export function getForgedCarbonTexture(): THREE.CanvasTexture {
  if (forgedCarbonCache) return forgedCarbonCache;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D context unavailable");

  ctx.fillStyle = "#181A1F";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 650; i++) {
    const x = ((i * 197) % 512);
    const y = ((i * 313 + (i % 19) * 23) % 512);
    const w = 12 + (i % 18);
    const h = 5 + (i % 10);
    const angle = ((i * 47) % 180) * (Math.PI / 180);
    const shade = 24 + (i % 34);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = `rgb(${shade},${shade + 2},${shade + 5})`;
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  forgedCarbonCache = tex;
  return tex;
}

export function getBrakeRotorTexture(): THREE.CanvasTexture {
  if (rotorDrillCache) return rotorDrillCache;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D context unavailable");

  ctx.fillStyle = "#545861";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle concentric carbon-ceramic lathe grooves
  for (let r = 90; r < 245; r += 3) {
    ctx.strokeStyle = r % 6 === 0 ? "#686D78" : "#444850";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Cross-drilled ventilation pattern
  ctx.fillStyle = "#181A1E";
  for (let spoke = 0; spoke < 24; spoke++) {
    const baseAngle = (spoke / 24) * Math.PI * 2;
    for (let step = 0; step < 4; step++) {
      const r = 128 + step * 28;
      const a = baseAngle + step * 0.08;
      ctx.beginPath();
      ctx.arc(256 + Math.cos(a) * r, 256 + Math.sin(a) * r, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  rotorDrillCache = tex;
  return tex;
}

/**
 * Core longitudinal hypercar chassis profile extruded along Z width.
 * Front faces +X, rear faces -X.
 */
export function createHypercarCoreBodyGeometry(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  // Sleek low-slung front aero nose (+X)
  s.moveTo(2.42, 0.18);
  s.quadraticCurveTo(2.44, 0.28, 2.18, 0.39);
  // Low wind-cheating hood ramp into windscreen base
  s.bezierCurveTo(1.75, 0.49, 1.32, 0.54, 0.96, 0.62);
  // Teardrop canopy roofline
  s.bezierCurveTo(0.54, 0.91, 0.08, 1.06, -0.35, 1.04);
  // Fastback rear deck
  s.bezierCurveTo(-0.92, 1.0, -1.68, 0.76, -2.28, 0.72);
  // Tail vertical cutoff & rear diffuser kick-up
  s.lineTo(-2.34, 0.54);
  s.lineTo(-2.22, 0.25);
  s.lineTo(-1.82, 0.16);
  // Flat Venturi underbody floor
  s.lineTo(1.9, 0.15);
  s.lineTo(2.42, 0.18);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 1.54,
    bevelEnabled: true,
    bevelThickness: 0.18,
    bevelSize: 0.09,
    bevelSegments: 5,
    curveSegments: 32,
  });
  geo.translate(0, 0, -0.77);
  return geo;
}

/**
 * Sculpted flared side wheel-arch haunch profile.
 */
export function createFenderArchGeometry(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(0.65, 0.16);
  s.bezierCurveTo(0.58, 0.64, 0.18, 0.78, -0.04, 0.78);
  s.bezierCurveTo(-0.34, 0.78, -0.62, 0.6, -0.68, 0.16);
  s.lineTo(-0.46, 0.16);
  s.absarc(0, 0.34, 0.43, Math.PI * 1.06, -0.06, true);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.3,
    bevelEnabled: true,
    bevelThickness: 0.09,
    bevelSize: 0.06,
    bevelSegments: 4,
    curveSegments: 24,
  });
  geo.translate(0, 0, -0.15);
  return geo;
}

/**
 * Aerodynamic teardrop cockpit glazing canopy.
 */
export function createCanopyGlassGeometry(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(0.96, 0.67);
  s.bezierCurveTo(0.52, 0.94, 0.08, 1.09, -0.36, 1.06);
  s.bezierCurveTo(-0.88, 1.02, -1.35, 0.85, -1.62, 0.76);
  s.lineTo(-1.15, 0.66);
  s.lineTo(0.96, 0.67);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 1.24,
    bevelEnabled: true,
    bevelThickness: 0.11,
    bevelSize: 0.05,
    bevelSegments: 4,
    curveSegments: 28,
  });
  geo.translate(0, 0, -0.62);
  return geo;
}

/**
 * High-camber active rear NACA airfoil wing.
 */
export function createAirfoilWingGeometry(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(0.24, 0.02);
  s.quadraticCurveTo(0.02, 0.055, -0.26, -0.015);
  s.quadraticCurveTo(-0.04, -0.028, 0.24, 0.02);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 1.88,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.01,
    bevelSegments: 2,
    curveSegments: 20,
  });
  geo.translate(0, 0, -0.94);
  return geo;
}
