import type { Metadata } from "next";
import { Syne, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CockpitHudNav } from "@/components/layout/CockpitHudNav";
import { AurelFooter } from "@/components/layout/AurelFooter";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aurel-concept.example"),
  title: {
    default: "AUREL V-01 — The Future Does Not Wait For Permission.",
    template: "%s | AUREL Electric Hypercar",
  },
  description:
    "Interactive 3D electric hypercar showcase with real-time CFD wind-tunnel airflow streamlines, metallic configurator, and quad-motor torque vectoring telemetry.",
  openGraph: {
    title: "AUREL V-01 — 1,980 PS Electric Hypercar Concept",
    description:
      "Explore the AUREL V-01 carbon-monocoque electric hypercar in interactive 3D with active aerodynamics and quad axial-flux telemetry.",
    images: ["/images/aurel-hero-silver.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen bg-titanium text-charcoal antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-crimson focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-titanium"
        >
          Skip to Main Content
        </a>
        <SmoothScrollProvider>
          <CockpitHudNav />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <AurelFooter />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
