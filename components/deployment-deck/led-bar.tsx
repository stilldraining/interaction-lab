"use client"

import { useEffect, useLayoutEffect, useRef } from "react"

import { hash } from "@/components/deployment-deck/hash"
import { card, deck, failColour, led } from "@/components/deployment-deck/deck-config"

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t)

// Share of the bar the fill edge has reached, u = share of the stage elapsed. The
// clip's bar eases out and never fills: it ends each stage at ~0.72.
export const fillAt = (u: number) => led.fill.a * (1 - Math.exp(-led.fill.k * Math.min(1, Math.max(0, u))))

type Props = {
  colour: string
  edge: string
  // performance.now ms the stage's bar started, and how long the stage runs, s.
  start: number
  seconds: number
  pending?: boolean // no cells yet (the clip's opening frames)
  failedAt?: number // performance.now ms the stage failed: red static from then
}

// The LED track: 16 rows of tiny cells on a 2.96 px pitch. Behind the fill edge,
// cells are lit in the stage colour through a 4 × 4 Bayer dither whose density
// follows X-shaped chevrons drifting right (so cells toggle in place rather than
// slide), packing denser and brighter just behind a solid edge column. Ahead, the
// colour glows out over grey cells, a few of which twinkle; a spark column sweeps
// the whole bar as each stage starts. On failure the lit cells turn to red static
// and the rest go dark red.
export function LedBar(props: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const latest = useRef(props)
  useLayoutEffect(() => {
    latest.current = props
  })

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const w = deck.width - card.padX * 2
    const h = card.bar.height
    const cols = Math.floor((w - led.padX * 2 - led.cell) / led.pitch) + 1
    const rows = led.rows
    const mid = (rows - 1) / 2
    const grey = rgb(led.unlitCell)
    const dark = [24, 24, 24]
    const red = rgb(failColour)
    let raf = 0

    const draw = (now: number) => {
      const dpr = Math.min(3, window.devicePixelRatio || 1)
      if (canvas.width !== Math.round(w * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const { colour, edge: edgeHex, start, seconds, pending, failedAt } = latest.current
      raf = requestAnimationFrame(draw)
      if (pending) return
      const failed = failedAt !== undefined && now >= failedAt
      // The clip blanks the bar for one frame as it fails.
      if (failed && now - failedAt < 17) return
      const t = Math.max(0, (now - start) / 1000)
      const tFill = failed ? (failedAt - start) / 1000 : t
      const p = fillAt(tFill / seconds)
      const C = rgb(colour)
      const E = rgb(edgeHex)
      const edge = p * cols
      const edgeCol = Math.floor(edge)
      const drift = reduced ? 0 : t * led.chevron.speed
      const tw = Math.floor(t / led.twinkle.every)
      const roll = Math.floor(t / led.staticEvery)
      const half = Math.floor(t / led.staticEvery + 0.5)
      const sparkCol = (t * led.spark.speed - led.padX) / led.pitch

      // A faint haze of the colour over the well just ahead of the edge.
      if (!failed) {
        const ex = led.padX + edge * led.pitch
        const len = led.glow * led.pitch
        const g = ctx.createLinearGradient(ex, 0, ex + len, 0)
        g.addColorStop(0, `rgba(${E[0]},${E[1]},${E[2]},0.13)`)
        g.addColorStop(1, `rgba(${E[0]},${E[1]},${E[2]},0)`)
        ctx.fillStyle = g
        ctx.fillRect(ex, led.padY - 1, len, rows * led.pitch)
      }

      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const x = led.padX + c * led.pitch
          const y = led.padY + r * led.pitch
          let col = grey
          let a = 1
          if (c <= edgeCol) {
            if (failed) {
              // Re-rolled every 6 frames, with about a third of the cells re-rolled
              // half-way between (the clip's static steps both ways).
              const n = hash(c, r, hash(c, r, 5) < 0.35 ? half + 1000 : roll)
              if (n < 0.34) {
                col = n < 0.05 ? mix(red, [255, 225, 232], 0.6) : red
                a = 0.5 + 0.5 * hash(c, r, roll + 3)
              } else col = mix(dark, red, 0.12 + 0.1 * hash(c, r, roll + 9))
            } else {
              const back = edge - c
              if (back < 1) {
                col = mix(E, [255, 255, 255], 0.22) // the solid edge column
              } else {
                // Chevrons (>>>) mirrored about the middle row, drifting right.
                // Each cell has its own fixed threshold, so as the field drifts
                // cells toggle in place, as the clip's do (~5 % a frame).
                const phase = (c - drift + Math.abs(r - mid) * led.chevron.slant) / led.chevron.period
                const tri = Math.abs((((phase % 1) + 1) % 1) - 0.5) * 2
                const band = Math.min(1, Math.max(0, (tri - 0.35) / 0.4))
                const near = Math.max(0, 1 - back / led.ramp)
                const density = Math.min(1, 0.32 + 0.58 * band * band * (3 - 2 * band) + near * 0.8)
                const lit = hash(c, r, 17) < density
                if (lit) {
                  col = mix(C, E, near * 0.75)
                  a = 0.72 + 0.28 * hash(c, r, 11)
                } else col = mix(dark, C, 0.18 + near * 0.3)
              }
            }
          } else {
            const ahead = c - edge
            if (failed) {
              col = mix(dark, red, 0.1)
              a = 0.8
              if (hash(c, r, roll) < 0.22) col = mix(dark, red, 0.22 + 0.2 * hash(c, r, roll + 4))
            } else {
              const glow = Math.max(0, 1 - ahead / led.glow)
              col = mix(grey, E, glow * glow * 0.62)
              // Twinkles: a few cells flash pale, re-rolled every ~8 frames.
              if (!reduced && hash(c, r, tw) < led.twinkle.share) col = [140, 140, 140]
              // The spark: a column sweeping the bar as the stage starts.
              if (!reduced && Math.abs(c - sparkCol) < led.spark.width / 2 && sparkCol < cols + 2) col = E
            }
          }
          ctx.fillStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${a.toFixed(3)})`
          ctx.fillRect(x, y, led.cell, led.cell)
        }
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" />
}
