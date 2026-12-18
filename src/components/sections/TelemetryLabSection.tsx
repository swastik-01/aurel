"use client";

import { useState } from "react";
import { DRIVE_MODES } from "@/data/aurel";
import type { DriveModeId } from "@/types/hypercar";

export function TelemetryLabSection({
  driveMode,
  setDriveMode,
}: {
  driveMode: DriveModeId;
  setDriveMode: (m: DriveModeId) => void;
}) {
  const [velocity, setVelocity] = useState(290);
  const [lateralG, setLateralG] = useState(1.2); // -2.2G (left) to +2.2G (right)

  const mode = DRIVE_MODES[driveMode];
  const speedRatio = velocity / 300;
  const downforceKg = Math.round(mode.peakDownforceKg * speedRatio * speedRatio);
  const frontLoadKg = Math.round(downforceKg * 0.42);
  const rearLoadKg = downforceKg - frontLoadKg;

  // Quad-motor independent torque vectoring calculation
  const baseTorquePerWheel = Math.round((mode.powerPs / 1980) * 605);
  const lateralShift = Math.round((lateralG / 2.2) * 210);
  const torqueFL = Math.max(80, Math.min(720, baseTorquePerWheel + lateralShift));
  const torqueFR = Math.max(80, Math.min(720, baseTorquePerWheel - lateralShift));
  const torqueRL = Math.max(110, Math.min(820, Math.round(baseTorquePerWheel * 1.15) + lateralShift));
  const torqueRR = Math.max(110, Math.min(820, Math.round(baseTorquePerWheel * 1.15) - lateralShift));

  const batteryDrawKw = Math.round((velocity / 412) * mode.powerPs * 0.735);

  return (
    <section
      id="telemetry"
      className="aero-grid-light border-y border-charcoal/10 bg-titanium px-4 py-24 text-charcoal sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1520px]">
        <div className="flex flex-col justify-between gap-6 border-b border-charcoal/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-crimson">
              Chapter 03 · Engineering & Telemetry Visualizer
            </div>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[1.0] tracking-tight sm:text-6xl">
              Four motors.
              <span className="block text-silver-muted">Zero mechanical lag.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-charcoal/75">
            Each wheel is driven by an independent axial-flux permanent magnet
            motor sampling yaw inertia 4,000 times per second to balance
            oversteer and cornering vector load.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Interactive Controls (5 cols) */}
          <div className="border border-charcoal/15 bg-titanium-panel p-6 sm:p-8 lg:col-span-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-charcoal/60">
              Interactive Physics Simulator
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              {(Object.keys(DRIVE_MODES) as DriveModeId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDriveMode(id)}
                  className={`border py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    driveMode === id
                      ? "border-charcoal bg-charcoal text-titanium"
                      : "border-charcoal/20 bg-titanium text-charcoal hover:border-charcoal"
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>

            <div className="mt-7">
              <div className="flex justify-between font-mono text-xs uppercase">
                <label htmlFor="sim-velocity">Simulated Velocity</label>
                <span className="font-bold tabular-nums">{velocity} km/h</span>
              </div>
              <input
                id="sim-velocity"
                type="range"
                min={40}
                max={412}
                value={velocity}
                onChange={(e) => setVelocity(Number(e.target.value))}
                className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none bg-charcoal/20 accent-crimson"
              />
            </div>

            <div className="mt-6">
              <div className="flex justify-between font-mono text-xs uppercase">
                <label htmlFor="sim-lat-g">Cornering Lateral G-Load</label>
                <span className="font-bold tabular-nums">
                  {lateralG > 0 ? `+${lateralG.toFixed(1)}G Right` : lateralG < 0 ? `${lateralG.toFixed(1)}G Left` : "0.0G Straight"}
                </span>
              </div>
              <input
                id="sim-lat-g"
                type="range"
                min={-2.2}
                max={2.2}
                step={0.1}
                value={lateralG}
                onChange={(e) => setLateralG(Number(e.target.value))}
                className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none bg-charcoal/20 accent-crimson"
              />
            </div>

            {/* Live Computed Totals */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-charcoal/15 pt-6 font-mono">
              <div className="border border-charcoal/10 bg-titanium p-4">
                <span className="block text-[9px] uppercase tracking-[0.2em] text-silver-muted">
                  Total Aero Load
                </span>
                <span className="mt-1 block text-2xl font-bold tabular-nums text-charcoal">
                  {downforceKg} kg
                </span>
              </div>
              <div className="border border-charcoal/10 bg-titanium p-4">
                <span className="block text-[9px] uppercase tracking-[0.2em] text-silver-muted">
                  900V Bus Output
                </span>
                <span className="mt-1 block text-2xl font-bold tabular-nums text-crimson">
                  {batteryDrawKw} kW
                </span>
              </div>
            </div>
          </div>

          {/* Real-Time Torque Vector & Downforce Balance SVG Telemetry (7 cols) */}
          <div className="flex flex-col justify-between border border-charcoal/15 bg-charcoal p-6 text-titanium sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-silver/15 pb-4 font-mono text-[10px] uppercase tracking-[0.22em]">
              <span className="text-silver">Torque Vectoring Chassis Telemetry</span>
              <span className="text-crimson">4,000 Hz Sampling</span>
            </div>

            {/* Four-Wheel Independent Torque Matrix */}
            <div className="my-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { label: "FRONT LEFT", val: torqueFL },
                { label: "FRONT RIGHT", val: torqueFR },
                { label: "REAR LEFT", val: torqueRL },
                { label: "REAR RIGHT", val: torqueRR },
              ].map((wheel) => {
                const pct = Math.min(100, Math.round((wheel.val / 820) * 100));
                return (
                  <div key={wheel.label} className="border border-silver/15 bg-charcoal-elevated p-4">
                    <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-silver-muted">
                      {wheel.label}
                    </div>
                    <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-titanium">
                      {wheel.val}
                      <span className="ml-1 text-xs font-normal text-silver-muted">Nm</span>
                    </div>
                    <div className="mt-3 h-1.5 w-full bg-silver/15">
                      <div
                        className="h-full bg-crimson transition-all duration-150"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Aerodynamic Downforce Curve SVG */}
            <div className="border-t border-silver/15 pt-5">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-silver-muted">
                <span>Front Splitter Load: {frontLoadKg} kg (42%)</span>
                <span>Rear Wing & Diffuser: {rearLoadKg} kg (58%)</span>
              </div>
              <div className="mt-3 flex h-3 w-full overflow-hidden bg-silver/15">
                <div className="h-full bg-titanium transition-all duration-200" style={{ width: "42%" }} />
                <div className="h-full bg-crimson transition-all duration-200" style={{ width: "58%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
