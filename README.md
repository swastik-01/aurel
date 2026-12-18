# AUREL — Electric Hypercar & Aerodynamic Wind Tunnel

> **Storyline:** *"The future does not wait for permission."*  
> High-impact automotive flagship featuring a real-time interactive 3D hypercar model, aerodynamic airflow visualizations, paint finish selector, and cockpit telemetry.

## Key Experiences

- **3D Hypercar Configurator (`AurelScene`, `AurelHypercar`, `AeroStreamlines`):** Interactive 360-degree vehicle orbit, procedural aerodynamic bodywork (`carGeometry`), rotating wheel assemblies (`HypercarWheel`), active particle airflow streamlines, and SVG telemetry fallback (`AurelFallbackStage`).
- **Interactive Telemetry Lab (`TelemetryLabSection`):** Mode switching across launch acceleration, cornering downforce, and thermal regeneration curves.
- **Gallery & Vehicle Allocation (`/engineering`, `/gallery`, `/#allocation`):** Cockpit HUD navigation (`CockpitHudNav`), engineering deep dives, and interactive vehicle reservation request flow.

## Tech Stack

- Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS
- Three.js · React Three Fiber · Drei
- GSAP · Motion · Lenis Smooth Scroll · Lucide Icons

## Local Development

```bash
npm install
npm run dev
# Opens http://localhost:3000
```

*Portfolio concept project — vehicle specifications, aerodynamics metrics, and brand claims are illustrative design demonstrations.*
