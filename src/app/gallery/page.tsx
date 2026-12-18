import type { Metadata } from "next";
import { GalleryClient } from "@/components/sections/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Daylight concrete studio, laminar wind-tunnel, and track chamber photographic archive of the AUREL V-01 electric hypercar.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
