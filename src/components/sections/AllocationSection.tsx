"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { DRIVE_MODES, PAINT_FINISHES, WHEEL_DESIGNS } from "@/data/aurel";
import type { DriveModeId, PaintFinishId, WheelDesignId } from "@/types/hypercar";

const DELIVERY_HUBS = ["Zürich Atelier", "Turin Proving Track", "Monterey Studio", "Tokyo Ginza"];

export function AllocationSection({
  paintId,
  wheelId,
  driveMode,
}: {
  paintId: PaintFinishId;
  wheelId: WheelDesignId;
  driveMode: DriveModeId;
}) {
  const [hub, setHub] = useState(DELIVERY_HUBS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [trackOrientation, setTrackOrientation] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [buildCode, setBuildCode] = useState<string | null>(null);

  const paint = PAINT_FINISHES[paintId];
  const wheel = WHEEL_DESIGNS[wheelId];
  const mode = DRIVE_MODES[driveMode];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg("Enter your full name to register this build specification.");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setErrorMsg("Provide a valid email address for the allocation dossier.");
      return;
    }
    setBuildCode(`AUR-${paint.code.split("-")[0]}-${100 + ((name.length * 73) % 899)}`);
  };

  return (
    <section
      id="reserve"
      className="aero-grid-light bg-titanium px-4 py-24 text-charcoal sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1520px] grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Live Spec Summary */}
        <div className="lg:col-span-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-crimson">
            Chapter 05 · Bespoke Allocation Build
          </div>
          <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[1.0] tracking-tight sm:text-5xl">
            Lock your V-01
            <span className="block text-silver-muted">configuration.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/75">
            Your exterior metallurgy, forged wheel selection, and baseline aero
            calibration from the 3D Wind Tunnel carry directly into this build
            sheet.
          </p>

          <div className="mt-8 border border-charcoal/15 bg-titanium-panel p-6 font-mono text-xs">
            <div className="border-b border-charcoal/15 pb-3 text-[10px] uppercase tracking-[0.22em] text-crimson">
              Current Active Build
            </div>
            <div className="flex justify-between border-b border-charcoal/10 py-3">
              <span className="text-silver-muted">BODY FINISH</span>
              <span className="font-semibold text-charcoal">
                {paint.name} ({paint.code})
              </span>
            </div>
            <div className="flex justify-between border-b border-charcoal/10 py-3">
              <span className="text-silver-muted">WHEEL SET</span>
              <span className="font-semibold text-charcoal">{wheel.name}</span>
            </div>
            <div className="flex justify-between border-b border-charcoal/10 py-3">
              <span className="text-silver-muted">DEFAULT CALIBRATION</span>
              <span className="font-semibold text-charcoal">
                {mode.label} ({mode.powerPs} PS)
              </span>
            </div>
            <div className="flex justify-between pt-3">
              <span className="text-silver-muted">CHASSIS SERIES</span>
              <span className="font-semibold text-charcoal">42 Concept Allocations</span>
            </div>
          </div>
        </div>

        {/* Right Interactive Build Form */}
        <div className="border border-charcoal/15 bg-charcoal p-6 text-titanium sm:p-10 lg:col-span-7">
          {buildCode ? (
            <div className="py-6">
              <div className="flex h-11 w-11 items-center justify-center bg-crimson text-titanium">
                <Check className="h-5 w-5" />
              </div>
              <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-crimson">
                Specification Logged
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase">
                Dossier {buildCode}
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-silver">
                Configuration recorded for <span className="text-titanium">{name}</span>{" "}
                at <span className="text-titanium">{hub}</span> in{" "}
                <span className="text-titanium">{paint.name}</span> on{" "}
                <span className="text-titanium">{wheel.name}</span> wheels (portfolio
                concept demonstration).
              </p>
              <button
                type="button"
                onClick={() => setBuildCode(null)}
                className="mt-7 border border-silver/30 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-titanium hover:border-crimson hover:bg-crimson"
              >
                Modify Specification
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="flex items-center justify-between border-b border-silver/15 pb-4">
                <h3 className="font-display text-2xl font-bold uppercase">
                  Request Private Allocation Dossier
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-crimson">
                  V-01 Concept
                </span>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="border border-crimson bg-crimson/15 px-4 py-3 text-xs text-titanium"
                >
                  {errorMsg}
                </div>
              )}

              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-silver-muted">
                  Commissioning Hub
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {DELIVERY_HUBS.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setHub(city)}
                      className={`border px-3 py-2.5 text-left font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                        hub === city
                          ? "border-crimson bg-crimson text-titanium"
                          : "border-silver/20 bg-charcoal-elevated text-silver hover:border-silver/50"
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="aurel-name"
                    className="block font-mono text-[10px] uppercase tracking-[0.22em] text-silver-muted"
                  >
                    Client Name
                  </label>
                  <input
                    id="aurel-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Lukas Weber"
                    className="mt-2 w-full border border-silver/20 bg-charcoal-elevated px-4 py-3 text-sm text-titanium placeholder:text-silver-muted/60 focus:border-crimson focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="aurel-email"
                    className="block font-mono text-[10px] uppercase tracking-[0.22em] text-silver-muted"
                  >
                    Email Address
                  </label>
                  <input
                    id="aurel-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="l.weber@telemetry.ch"
                    className="mt-2 w-full border border-silver/20 bg-charcoal-elevated px-4 py-3 text-sm text-titanium placeholder:text-silver-muted/60 focus:border-crimson focus:outline-none"
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 font-mono text-xs text-silver">
                <input
                  type="checkbox"
                  checked={trackOrientation}
                  onChange={(e) => setTrackOrientation(e.target.checked)}
                  className="h-4 w-4 accent-crimson"
                />
                <span>Include Turin Wind-Tunnel & Proving Track Orientation</span>
              </label>

              <button
                type="submit"
                className="w-full bg-crimson px-6 py-4 font-mono text-xs font-medium uppercase tracking-[0.26em] text-titanium transition-colors hover:bg-titanium hover:text-charcoal"
              >
                Register V-01 Build Specification
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
