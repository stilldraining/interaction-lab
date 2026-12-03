"use client";

import { DotMatrix } from "@/components/lab-vendor/dots-engine/compare/dot-matrix";
import { latticeOf } from "@/components/lab-vendor/dots-engine/compare/dot-matrix-lattice";
import { bakeTrack } from "@/components/lab-vendor/dots-engine/compare/dot-matrix-track";
import { terrainScene } from "./terrain-scene";

// palette order: mint, mid, dark, small, white, yellow. Brightened so the engine's
// alpha-over-ground and white-core mixing lands on the reference tones.
const COLORS = ["#71ff83", "#6bd487", "#3b8b5d", "#54896c", "#7fc383", "#ffda00"];
const LOOK = { dot: "round", glow: 0, floor: 0, colors: COLORS, morph: "none" } as const;
const SCENE = terrainScene();
const LATTICE = { cols: 80, rows: 100 };

// The engine bakes a scene to a track in a worker; the capture steps a frozen clock and
// cannot wait for it, so bake once up front with the engine's own synchronous baker.
if (typeof window !== "undefined") {
  bakeTrack(SCENE, latticeOf(LATTICE));
}

export function Terrain() {
  return (
    <div
      className="fixed top-0 left-0 overflow-hidden"
      style={{ width: 1080, height: 1350, background: "#022512", colorScheme: "dark" }}
    >
      <DotMatrix
        pattern={SCENE}
        lattice={LATTICE}
        size={1350}
        look={LOOK}
      />
    </div>
  );
}
