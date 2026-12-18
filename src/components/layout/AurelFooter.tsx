import Link from "next/link";

export function AurelFooter() {
  return (
    <footer className="border-t border-silver/15 bg-charcoal px-5 py-16 text-titanium sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-10 border-b border-silver/15 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-3xl font-bold tracking-[0.28em]">
              AUREL
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-silver-muted">
              The future does not wait for permission. Quad axial-flux electric
              hypercar engineering study pairing active ground-effect aerodynamics
              with a 900V structural carbon monocoque.
            </p>
            <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-crimson">
              ZÜRICH · TURIN · MONTEREY · TOKYO
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver-muted">
              Telemetry & Systems
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-silver">
              <li>
                <Link href="/#wind-tunnel" className="hover:text-titanium">
                  01 / Interactive 3D Wind Tunnel
                </Link>
              </li>
              <li>
                <Link href="/#telemetry" className="hover:text-titanium">
                  02 / Quad-Motor Torque Simulator
                </Link>
              </li>
              <li>
                <Link href="/engineering" className="hover:text-titanium">
                  03 / Chassis & 900V Architecture
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-titanium">
                  04 / Photographic Archive
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver-muted">
              Allocation
            </div>
            <ul className="mt-4 space-y-2.5 font-mono text-xs text-silver">
              <li>Series Target: 42 Units</li>
              <li>Monocoque Dry Mass: 1,690 kg</li>
              <li>Output: 1,980 PS / 2,420 Nm</li>
              <li className="pt-2">
                <Link
                  href="/#reserve"
                  className="inline-block border border-crimson px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-titanium hover:bg-crimson"
                >
                  Configure Build
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-silver-muted sm:flex-row">
          <p>
            AUREL AUTOMOTIVE — Original Creative Portfolio Concept Study (Fictional
            Electric Hypercar Brand).
          </p>
          <p>Performance metrics represent illustrative engineering targets.</p>
        </div>
      </div>
    </footer>
  );
}
