"use client"

import { ShaderMount, SmokeRing } from "@paper-design/shaders-react"
import type { PaperShaderElement } from "@paper-design/shaders"
import { motion, useMotionValueEvent, useTransform, type MotionValue } from "motion/react"
import { useMemo, useRef } from "react"

import { filmRingShader } from "./film-ring-shader"
import { smokeRingColors, smokeRingScale } from "./wipe-theme"

export const ringVariants = ["film", "smoke"] as const
export type RingVariant = (typeof ringVariants)[number]

type Props = {
  variant: RingVariant
  // Card size and ring centre in CSS px, measured by the card.
  size: { w: number; h: number }
  center: { x: number; y: number }
  // Driven by the card with Motion. radius is CSS px, fade is 0..1.
  radius: MotionValue<number>
  fade: MotionValue<number>
  active: boolean
}

// The shader layer of the wipe. Motion owns the numbers; each change is pushed
// straight into the WebGL uniforms through Paper's mount, never through React
// state, so the card doesn't re-render 60 times a second.
export function WipeRing(props: Props) {
  return props.variant === "film" ? <FilmRing {...props} /> : <SmokeWipe {...props} />
}

// Our own GLSL on Paper's ShaderMount. Covers the card exactly.
function FilmRing({ size, center, radius, fade, active }: Props) {
  const ref = useRef<PaperShaderElement>(null)
  // Memoised: a new uniforms object would make the mount reset every uniform,
  // including the radius Motion is driving.
  const uniforms = useMemo(
    () => ({
      u_size: [size.w, size.h],
      u_center: [center.x, center.y],
      u_radius: 0,
      u_band: 16,
      u_fade: 0,
    }),
    [size.w, size.h, center.x, center.y],
  )
  const push = (u: Record<string, number>) => ref.current?.paperShaderMount?.setUniforms(u)
  useMotionValueEvent(radius, "change", (r) => push({ u_radius: r }))
  useMotionValueEvent(fade, "change", (f) => push({ u_fade: f }))

  return (
    <ShaderMount
      ref={ref}
      fragmentShader={filmRingShader}
      uniforms={uniforms}
      speed={active ? 1 : 0}
      className="pointer-events-none absolute inset-0 mix-blend-screen"
    />
  )
}

// Paper's stock SmokeRing. Its ring lives in object space (-0.5..0.5 across
// the shorter side), so it gets a square box centred on the burst, big enough
// to reach the far corner, and its radius uniform is px / box side. Its edge is
// noise-scaled, so smokeRingScale nudges it to sit on the reveal mask.
function SmokeWipe({ size, center, radius, fade, active }: Props) {
  const ref = useRef<PaperShaderElement>(null)
  const side = useMemo(() => {
    const far = Math.max(
      Math.hypot(center.x, center.y),
      Math.hypot(size.w - center.x, center.y),
      Math.hypot(center.x, size.h - center.y),
      Math.hypot(size.w - center.x, size.h - center.y),
    )
    return Math.ceil(far * 2.6)
  }, [size.w, size.h, center.x, center.y])

  useMotionValueEvent(radius, "change", (r) =>
    ref.current?.paperShaderMount?.setUniforms({ u_radius: (r / side) * smokeRingScale }),
  )
  const opacity = useTransform(fade, (f) => f)

  return (
    <motion.div
      className="pointer-events-none absolute mix-blend-screen"
      style={{ left: center.x - side / 2, top: center.y - side / 2, width: side, height: side, opacity }}
    >
      <SmokeRing
        ref={ref}
        className="size-full"
        colorBack="#00000000"
        colors={smokeRingColors}
        radius={0}
        thickness={0.035}
        innerShape={0.9}
        noiseScale={1.4}
        noiseIterations={3}
        speed={active ? 1.5 : 0}
      />
    </motion.div>
  )
}
