"use client"

import { ParticlesProvider } from "@tsparticles/react"

import { initParticles } from "./particles-init"

// One provider for the page, registering every tsParticles plugin it uses.
export function ParticlesShell({ children }: { children: React.ReactNode }) {
  return <ParticlesProvider init={initParticles}>{children}</ParticlesProvider>
}
