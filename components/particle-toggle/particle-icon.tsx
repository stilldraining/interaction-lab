"use client"

import { useAnimationFrame, useReducedMotion } from "motion/react"
import { useEffect, useRef } from "react"

import { icons, type Cell, type Tone } from "@/components/particle-toggle/particle-icons"
import {
  burst,
  cellPitch,
  cellSize,
  colourFollow,
  toggleSize,
} from "@/components/particle-toggle/particle-toggle-motion"

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  tx: number
  ty: number
  // Current and target colour: r, g, b (0–255) and alpha (0–1).
  rgba: number[]
  goal: number[]
  releaseAt: number
}

const tones: Tone[] = ["moon", "shade", "star", "sun", "ray"]
const rand = (a: number, b: number) => a + Math.random() * (b - a)
const angle = (x: number, y: number) => Math.atan2(y, x)

// One frame: move every cell (drifting before its release, then springing home),
// blend its colour and draw it. Kept outside the component so it can update the
// particle list in place.
function stepAndDraw(
  ctx: CanvasRenderingContext2D,
  list: Particle[],
  now: number,
  dt: number,
  dpr: number,
  size: number
) {
  const k = burst.stiffness
  const c = 2 * burst.dampingRatio * Math.sqrt(k)
  const fade = 1 - Math.exp(-colourFollow * dt)
  ctx.setTransform(dpr, 0, 0, dpr, size / 2 * dpr, size / 2 * dpr)
  ctx.clearRect(-size / 2, -size / 2, size, size)
  for (const p of list) {
    if (now >= p.releaseAt) {
      p.vx += (-k * (p.x - p.tx) - c * p.vx) * dt
      p.vy += (-k * (p.y - p.ty) - c * p.vy) * dt
    } else {
      const drag = Math.exp(-burst.drag * dt)
      p.vx *= drag
      p.vy *= drag
    }
    p.x += p.vx * dt
    p.y += p.vy * dt
    for (let i = 0; i < 4; i++) p.rgba[i] += (p.goal[i] - p.rgba[i]) * fade
    const [r, g, b, alpha] = p.rgba
    if (alpha < 0.02) continue
    // Bright cells glow, as on the night moon.
    const bright = (r + g + b) / 3 > 170
    ctx.shadowBlur = bright ? 5 : 0
    ctx.shadowColor = `rgba(${r | 0},${g | 0},${b | 0},0.85)`
    ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${alpha.toFixed(3)})`
    ctx.fillRect(p.x - cellSize / 2, p.y - cellSize / 2, cellSize, cellSize)
  }
}

// Canvas can't read CSS variables, so the cell colours are resolved once on mount.
function readTones(el: HTMLElement) {
  const style = getComputedStyle(el)
  const out = {} as Record<Tone, number[]>
  for (const tone of tones) {
    const hex = style.getPropertyValue(`--ptoggle-cell-${tone}`).trim() || "#ffffff"
    const n = parseInt(hex.slice(1), 16)
    out[tone] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }
  return out
}

// The icon in the knob: a few dozen square cells. When `mode` changes every cell
// bursts outward, drifts, then springs to a cell of the new picture, blending its
// colour on the way. Cells the new picture doesn't need fade out in the cloud.
export function ParticleIcon({ mode }: { mode: "night" | "day" }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const particles = useRef<Particle[]>([])
  const colours = useRef<Record<Tone, number[]> | null>(null)
  const clock = useRef(0)
  const shown = useRef<"night" | "day" | null>(null)
  const reduced = useReducedMotion()
  const size = toggleSize.knob

  // Point every particle at the new picture. Both sides are sorted by angle
  // around the centre so cells travel roughly outward and round, not across.
  useEffect(() => {
    const el = canvas.current
    if (!el) return
    colours.current ??= readTones(el)
    const cells: Cell[] = [...icons[mode]].sort((a, b) => angle(a.x, a.y) - angle(b.x, b.y))
    const list = particles.current
    // Only a real change of picture bursts. StrictMode runs this effect twice on
    // mount, and the second run must not scatter the first picture.
    if (shown.current === mode) return
    const first = shown.current === null
    shown.current = mode
    while (list.length < Math.max(icons.night.length, icons.day.length)) {
      list.push({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, rgba: [255, 255, 255, 0], goal: [255, 255, 255, 0], releaseAt: 0 })
    }
    const order = [...list].sort((a, b) => angle(a.x, a.y) - angle(b.x, b.y))
    const now = clock.current
    order.forEach((p, i) => {
      // Spread the picture's cells evenly over all the particles.
      const cell = i < cells.length ? cells[i] : null
      if (cell) {
        const rgb = colours.current![cell.tone]
        p.tx = cell.x * cellPitch
        p.ty = cell.y * cellPitch
        p.goal = [...rgb, cell.alpha]
      } else {
        // Spare: drift to a loose spot in the cloud and fade out.
        p.tx = p.x + rand(-14, 14)
        p.ty = p.y + rand(-14, 14)
        p.goal = [...p.rgba.slice(0, 3), 0]
      }
      if (first || reduced) {
        p.x = p.tx
        p.y = p.ty
        p.rgba = [...p.goal]
        p.releaseAt = now
        return
      }
      const a = rand(0, Math.PI * 2)
      const speed = rand(...burst.speed) * cellPitch
      p.vx += Math.cos(a) * speed
      p.vy += Math.sin(a) * speed
      p.releaseAt = now + rand(...burst.release)
    })
  }, [mode, reduced])

  useAnimationFrame((_, delta) => {
    const el = canvas.current
    const ctx = el?.getContext("2d")
    if (!el || !ctx) return
    const dt = Math.min(0.05, delta / 1000)
    clock.current += dt
    const dpr = Math.min(4, window.devicePixelRatio || 1)
    if (el.width !== Math.round(size * dpr)) {
      el.width = Math.round(size * dpr)
      el.height = Math.round(size * dpr)
    }
    stepAndDraw(ctx, particles.current, clock.current, dt, dpr, size)
  })

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="pointer-events-none absolute top-1/2 left-1/2 size-27 -translate-x-1/2 -translate-y-1/2"
    />
  )
}
