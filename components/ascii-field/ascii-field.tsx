"use client"

import { useAnimationFrame, useReducedMotion } from "motion/react"
import { useEffect, useMemo, useRef } from "react"

import {
  asciiCell,
  asciiContrast,
  asciiRamp,
  asciiScale,
  asciiThreshold,
  asciiTones,
  type AsciiTone,
} from "@/components/ascii-field/ascii-field-config"
import { createNoise3D } from "@/components/ascii-field/simplex"
import { cn } from "@/lib/utils"

// Mix two #rrggbb colours.
const mix = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16)
  const pb = parseInt(b.slice(1), 16)
  const ch = (shift: number) =>
    Math.round(((pa >> shift) & 255) * (1 - t) + ((pb >> shift) & 255) * t)
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`
}

type Field = {
  canvas: HTMLCanvasElement
  cols: number
  rows: number
  dpr: number
  family: string
  noise: (x: number, y: number, z: number) => number
  palette: string[]
}

// One frame of the field at `time` (ms).
function drawField(field: Field, time: number) {
  const { canvas, cols, rows, dpr, family, noise, palette } = field
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const z = (time / 1000) * asciiScale.speed
  const span = 1 - asciiThreshold
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.font = `${asciiCell.font}px ${family}`
  ctx.textBaseline = "top"
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col * asciiScale.x
      const y = row * asciiScale.y
      // Two octaves, normalised to 0..1.
      const v =
        (noise(x, y, z) * 0.8 + noise(x * 2.1, y * 2.1, z * 1.6) * 0.2) * 0.5 +
        0.5
      if (v < asciiThreshold) continue
      const step = Math.min(
        asciiRamp.length - 1,
        Math.floor(
          Math.min(1, ((v - asciiThreshold) / span) * asciiContrast) *
            asciiRamp.length
        )
      )
      ctx.fillStyle = palette[step]
      ctx.fillText(
        asciiRamp[step],
        col * asciiCell.width,
        row * asciiCell.height
      )
    }
  }
}

// A region of ASCII characters drawn from a flowing noise field: blank where the
// field is low (the drifting holes), denser characters and brighter colours where
// it rises. Fills its parent; `seed` picks the region of the field.
export function AsciiField({
  tone,
  seed,
  className,
}: {
  tone: AsciiTone
  seed: number
  className?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const field = useRef<Field>(null)
  const reduced = useReducedMotion()
  const noise = useMemo(() => createNoise3D(seed), [seed])
  // Colours per ramp step, worked out once.
  const palette = useMemo(() => {
    const [low, mid, high] = asciiTones[tone]
    return [...asciiRamp].map((_, i) => {
      const t = i / (asciiRamp.length - 1)
      return t < 0.5 ? mix(low, mid, t * 2) : mix(mid, high, (t - 0.5) * 2)
    })
  }, [tone])

  // Size the canvas to its box, in whole cells. Canvas fonts can't read CSS
  // variables, so the mono family is resolved here too.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const mono = getComputedStyle(canvas).getPropertyValue("--font-mono").trim()
    const family = `${mono ? `${mono}, ` : ""}ui-monospace, monospace`
    const fit = () => {
      // Layout size, not the on-screen box: a scaled-down parent must not coarsen the grid.
      const box = { width: canvas.offsetWidth, height: canvas.offsetHeight }
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(box.width * dpr)
      canvas.height = Math.round(box.height * dpr)
      field.current = {
        canvas,
        cols: Math.ceil(box.width / asciiCell.width),
        rows: Math.ceil(box.height / asciiCell.height),
        dpr,
        family,
        noise,
        palette,
      }
      drawField(field.current, performance.now())
    }
    const observer = new ResizeObserver(fit)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [noise, palette])

  useAnimationFrame((time) => {
    if (!reduced && field.current) drawField(field.current, time)
  })

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("block size-full", className)}
    />
  )
}
