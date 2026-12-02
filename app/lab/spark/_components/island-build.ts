import { SplatMesh } from "@sparkjsdev/spark"

import { sampleIsland } from "./island-sdf"
import { createPulseModifier } from "./pulse-modifier"

// Builds the island's SplatMesh once, outside React, and hands back methods to
// drive it. Keeping the three.js objects behind methods means the component
// never assigns to them, which React's compiler lint rules would reject.
export function buildIsland(spacing: number) {
  const start = performance.now()
  const splats = sampleIsland(spacing)
  const fx = createPulseModifier()
  const mesh = new SplatMesh({
    maxSplats: splats.length,
    constructSplats: (packed) => {
      for (const s of splats) packed.pushSplat(s.center, s.scales, s.quaternion, s.opacity, s.color)
    },
    objectModifier: fx.modifier,
  })
  const buildMs = performance.now() - start

  return {
    mesh,
    count: splats.length,
    buildMs,
    // Seconds since start, and seconds since the last pulse.
    tick(time: number, sincePulse: number) {
      fx.time.value = time
      fx.pulse.value = sincePulse
      mesh.updateVersion()
    },
    dispose() {
      mesh.dispose()
    },
  }
}
