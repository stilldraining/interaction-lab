"use client"

import { useEffect, useLayoutEffect, useRef } from "react"

import { hash } from "@/components/green-dot-terrain/noise"
import { bar, deck } from "@/components/deployment-deck/deck-config"

const bayer4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16)
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))

type Props = {
  colour: string
  // When the stage started (performance.now ms) and how long it runs, s; the fill
  // stops at `stopAt` (a share of the bar) when the stage fails.
  start: number
  seconds: number
  failed: boolean
  stopAt?: number
}

// The LED track: a grid of tiny cells. Behind the fill edge cells light in the
// stage colour through a dither whose density rides on chevrons running left to
// right, packing solid towards a bright edge column; ahead of it a fading glow of
// the colour, then dim grey cells with the odd twinkle. On failure the lit cells
// turn to red static and the fill stops.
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
    const w = deck.width - bar.inset * 2
    const h = bar.height
    const cols = Math.floor((w - bar.pad * 2) / bar.pitch)
    const rows = Math.floor((h - bar.pad * 2) / bar.pitch)
    const mid = (rows - 1) / 2
    const born = performance.now()
    let raf = 0

    const draw = (now: number) => {
      const dpr = Math.min(3, window.devicePixelRatio || 1)
      if (canvas.width !== Math.round(w * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const { colour, start, seconds, failed, stopAt } = latest.current
      const progress = failed ? (stopAt ?? 1) : Math.min(1, (now - start) / 1000 / seconds)
      const [R, G, B] = rgb(colour)
      const t = (now - born) / 1000
      const edge = Math.min(cols, Math.round(progress * cols))
      const frame = Math.floor(t * 30)
      const tw = Math.floor(t * 6)
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const x = bar.pad + c * bar.pitch
          const y = bar.pad + r * bar.pitch
          const th = bayer4[(r % 4) * 4 + (c % 4)]
          let a = 0
          let col: number[] = [R, G, B]
          if (c < edge) {
            if (failed) {
              a = hash(c, r, frame) < 0.42 ? 0.55 + 0.45 * hash(c, r, frame + 7) : 0.12
            } else {
              const back = edge - c
              // Chevrons: diagonals mirrored about the middle row, moving right.
              const phase = (c + Math.abs(r - mid) * 1.1 - (reduced ? 0 : t * 26)) / 22
              const tri = Math.abs((((phase % 1) + 1) % 1) - 0.5) * 2
              const density = back < 3 ? 1 : Math.min(1, 0.32 + 0.38 * tri + Math.max(0, 1 - back / 26) * 0.6)
              const lit = th < density
              const lift = Math.max(0, 1 - back / 30)
              a = lit ? 0.62 + 0.38 * lift : 0.16 + 0.12 * lift
              if (back < 2) a = 1
            }
          } else {
            // Ahead of the fill: a glow of the colour fading out, then grey cells.
            const ahead = c - edge
            const glow = failed ? 0 : Math.exp(-ahead / 14)
            col = [R * glow + 62 * (1 - glow), G * glow + 62 * (1 - glow), B * glow + 62 * (1 - glow)]
            a = 0.55 + 0.1 * glow
            if (failed && hash(c, r, frame) < 0.06) {
              col = rgb(colour)
              a = 0.35
            }
            // Twinkles: a few cells flash pale.
            if (!reduced && hash(c, r, tw) < 0.006) {
              col = [190, 190, 190]
              a = 0.9
            }
            // The spark: early in a stage, a bright column flashes out ahead.
            if (!failed && !reduced && t < 0.35 && c === edge + 9 + Math.floor(hash(born, 1) * 20)) {
              col = [R, G, B]
              a = 1 - t / 0.35
            }
          }
          ctx.fillStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${a.toFixed(3)})`
          ctx.fillRect(x, y, bar.cell, bar.cell)
        }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" />
}
