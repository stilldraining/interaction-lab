"use client"

import { ShaderMount } from "@paper-design/shaders-react"
import type { PaperShaderElement } from "@paper-design/shaders"
import { useMotionValueEvent, type MotionValue } from "motion/react"
import { useMemo, useRef } from "react"

import { filmRingShader } from "@/components/task-toast-stack/film-ring-shader"

type Props = {
  size: { w: number; h: number }
  center: { x: number; y: number }
  radius: MotionValue<number>
  fade: MotionValue<number>
  speck: MotionValue<number>
  spread: MotionValue<number>
  running: boolean
}

// The ring and its specks, over the whole card. Motion owns the numbers; each
// change goes straight into the WebGL uniforms through Paper's mount, so the card
// never re-renders while the ring moves.
export function FilmRing({ size, center, radius, fade, speck, spread, running }: Props) {
  const ref = useRef<PaperShaderElement>(null)
  // Memoised: a new object would make the mount reset every uniform, including
  // the radius Motion is driving.
  const uniforms = useMemo(
    () => ({
      u_size: [size.w, size.h],
      u_center: [center.x, center.y],
      u_radius: radius.get(),
      u_fade: fade.get(),
      u_speck: speck.get(),
      u_spread: spread.get(),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [size.w, size.h, center.x, center.y]
  )
  const push = (u: Record<string, number>) => ref.current?.paperShaderMount?.setUniforms(u)
  useMotionValueEvent(radius, "change", (r) => push({ u_radius: r }))
  useMotionValueEvent(fade, "change", (f) => push({ u_fade: f }))
  useMotionValueEvent(speck, "change", (s) => push({ u_speck: s }))
  useMotionValueEvent(spread, "change", (s) => push({ u_spread: s }))

  return (
    <ShaderMount
      ref={ref}
      fragmentShader={filmRingShader}
      uniforms={uniforms}
      speed={running ? 1 : 0}
      minPixelRatio={1}
      className="pointer-events-none absolute inset-0 mix-blend-screen"
    />
  )
}
