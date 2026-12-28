"use client";

import { SublevelStudioLandingPage } from "@/src/shaders/landing-pages/LandingPages";
import "@/src/shaders/threeui.css";

export default function Home() {
  return (
    <main className="shader-frame" aria-label="sublevel.studio">
      <SublevelStudioLandingPage />
    </main>
  );
}
