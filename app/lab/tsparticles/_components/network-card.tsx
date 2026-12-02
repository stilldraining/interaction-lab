"use client"

import type { ISourceOptions } from "@tsparticles/engine"
import Particles, { useParticlesProvider } from "@tsparticles/react"

// tsParticles' classic "network": drifting points joined by faint links. The
// pointer pushes them away (repulse) and a click adds a few (push). It sits
// behind real content, contained in the card rather than full screen.

const options: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: { value: "transparent" } },
  fpsLimit: 60,
  detectRetina: true,
  particles: {
    // Density scales the count by area (to ~7 in a card this size); off = exact.
    number: { value: 70, density: { enable: false } },
    // v4: colour lives under paint.fill. A v3-style `color` key is accepted by
    // the types (ISourceOptions allows unknown keys) but silently ignored.
    paint: {
      fill: {
        enable: true,
        color: { value: ["#8a5cff", "#2de3d0", "#ff5fc8"] },
      },
    },
    links: {
      enable: true,
      distance: 120,
      color: "#6b6f8a",
      opacity: 0.35,
      width: 1,
    },
    move: { enable: true, speed: 0.6, outModes: { default: "bounce" } },
    size: { value: { min: 1, max: 2.5 } },
    opacity: { value: { min: 0.4, max: 0.9 } },
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: "repulse" },
      onClick: { enable: true, mode: "push" },
    },
    modes: {
      repulse: { distance: 90, duration: 0.4 },
      push: { quantity: 3 },
    },
  },
}

// Mount <Particles> only after the provider has registered the slim bundle;
// mounted earlier it starts with the bare engine and ignores links and colours.
function Network() {
  const { loaded } = useParticlesProvider()
  return loaded ? (
    <Particles
      id="lab-network"
      options={options}
      className="absolute inset-0"
    />
  ) : null
}

export function NetworkCard() {
  return (
    <>
      <div className="relative h-80 w-full max-w-2xl overflow-clip rounded-2xl border border-border bg-[#0b0614]">
        <Network />
        <div className="pointer-events-none relative flex h-full flex-col justify-end gap-1 p-8">
          <span className="font-mono text-xs text-zinc-400">EDGE NETWORK</span>
          <h2 className="text-2xl font-semibold text-zinc-100">
            142 nodes, all healthy
          </h2>
          <p className="text-sm text-zinc-400">
            Move the pointer to part the network; click to add nodes.
          </p>
        </div>
      </div>
    </>
  )
}
