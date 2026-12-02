"use client"

import { Billboard, Text } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import type { RefObject } from "react"
import { Vector3 } from "three"

export const labelModes = ["dom", "troika", "off"] as const
export type LabelMode = (typeof labelModes)[number]

const POSITION = new Vector3(0.15, 0.68, 0.35)

// A HUD tag over the crystal, two ways:
// - troika: troika-three-text through drei's <Text>, crisp SDF text inside the
//   WebGL scene. In this scene it stops Spark's splats rendering: they vanish
//   as soon as a <Text> mounts and don't come back. renderOrder and dropping
//   <Billboard> didn't help. Kept selectable to reproduce it.
// - dom (default): a plain DOM element over the canvas, moved every frame to
//   the 3D point's projected screen position. Doesn't touch the WebGL scene.
//   (drei's <Html> should do this, but its content never rendered here.)
// troika's font is a local TTF: given no font, troika fetches font data and
// files from cdn.jsdelivr.net at runtime.

export function TroikaLabel() {
  return (
    <Billboard position={POSITION}>
      <Text
        font="/lab/fonts/Geist-Regular.ttf"
        fontSize={0.055}
        letterSpacing={0.08}
        color="#2de3d0"
        anchorX="center"
        anchorY="bottom"
        outlineWidth={0.004}
        outlineColor="#0c0d12"
      >
        NODE-07 · 99.9%
      </Text>
      <Text
        font="/lab/fonts/Geist-Regular.ttf"
        position={[0, -0.012, 0]}
        fontSize={0.028}
        letterSpacing={0.12}
        color="#a6a9bd"
        anchorX="center"
        anchorY="top"
      >
        EDGE · LONDON
      </Text>
    </Billboard>
  )
}

// Inside the <Canvas>: projects the label's 3D point each frame and moves the
// DOM label (outside the canvas) there.
const projected = new Vector3()
// A plain function, so the React compiler doesn't treat the DOM write as
// mutating a prop.
function place(el: HTMLElement, x: number, y: number, visible: boolean) {
  el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`
  el.style.visibility = visible ? "visible" : "hidden"
}
export function DomLabelTracker({ target }: { target: RefObject<HTMLDivElement | null> }) {
  useFrame(({ camera, size }) => {
    const el = target.current
    if (!el) return
    projected.copy(POSITION).project(camera)
    const x = (projected.x * 0.5 + 0.5) * size.width
    const y = (-projected.y * 0.5 + 0.5) * size.height
    place(el, x, y, projected.z < 1)
  })
  return null
}

// Outside the <Canvas>, over it.
export function DomLabel({ ref }: { ref: RefObject<HTMLDivElement | null> }) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 flex flex-col items-center gap-0.5 font-mono whitespace-nowrap"
    >
      <span className="rounded-sm bg-[#0c0d12]/70 px-1.5 py-0.5 text-[11px] tracking-wider text-[#2de3d0]">
        NODE-07 · 99.9%
      </span>
      <span className="text-[9px] tracking-widest text-[#a6a9bd]">EDGE · LONDON</span>
    </div>
  )
}
