"use client"

import { useEffect, useLayoutEffect, useRef } from "react"

import { hash } from "@/components/deployment-deck/hash"
import { card, deck, failColour, led } from "@/components/deployment-deck/deck-config"

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t)
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (v: number) => v * v * (3 - 2 * v)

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

// The well's inside, CSS px (its 1 px border is outside the canvas).
const W = deck.width - card.padX * 2 - 2
const H = card.bar.height - 2

// The LED track: 177 × 16 cells on a whole 3 px pitch, drawn on whole device pixels.
// Behind the fill edge each row carries a cosine density band that drifts right while a
// 7-row sine wave sways the rows against each other; the 4 × 4 Bayer matrix dithers it
// into the clip's herringbone of solid runs, checkerboards and quarter-tones. A soft
// whitish pulse runs through it every ~1.9 s. The edge column and three behind it are
// solid; ahead, the edge colour hazes out over grey cells, a few of which twinkle, and a
// comet-like spark sweeps them as each stage starts. The last columns fade into the
// well and the corner cells are left out, rounding the field. On failure the lit cells
// turn to red static and the rest go dark red.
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
    const { cols, rows, pitch, cell, pattern: pat, pulse, spark } = led
    const grey = rgb(led.unlitCell)
    const well = rgb(led.well)
    const dark = [24, 24, 24]
    const red = rgb(failColour)
    const toward = rgb(pulse.towards)
    const twinkle = rgb(led.twinkle.colour)
    const ox = (W - ((cols - 1) * pitch + cell)) / 2
    const oy = (H - ((rows - 1) * pitch + cell)) / 2
    let raf = 0
    let dpr = 0
    let xs: number[] = []
    let ys: number[] = []
    let size = 0

    const layout = () => {
      dpr = Math.min(4, window.devicePixelRatio || 1)
      const bw = Math.round(W * dpr)
      const bh = Math.round(H * dpr)
      canvas.width = bw
      canvas.height = bh
      // CSS size from the bitmap, so the browser never rescales it.
      canvas.style.width = `${bw / dpr}px`
      canvas.style.height = `${bh / dpr}px`
      xs = Array.from({ length: cols }, (_, c) => Math.round((ox + c * pitch) * dpr))
      ys = Array.from({ length: rows }, (_, r) => Math.round((oy + r * pitch) * dpr))
      // Every cell the same whole number of device pixels, with at least a 1 px gap.
      size = Math.max(1, Math.min(Math.round(cell * dpr), Math.floor(pitch * dpr) - 1))
    }

    // The card can still land a fraction of a device pixel off (layout fractions the
    // browser doesn't snap); the canvas is drawn pixelated, so any such shift moves whole
    // pixels instead of blending each cell into its gaps.

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)
      if ((window.devicePixelRatio || 1) !== dpr) layout()
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const { colour, edge: edgeHex, start, seconds, pending, failedAt } = latest.current
      if (pending) return
      const failed = failedAt !== undefined && now >= failedAt
      // The clip blanks the bar for one frame as it fails.
      if (failed && now - failedAt < 17) return
      const t = Math.max(0, (now - start) / 1000)
      const tFill = failed ? (failedAt - start) / 1000 : t
      const C = rgb(colour)
      const E = rgb(edgeHex)
      const gap = mix(well, C, led.gap)
      const edgeCol = Math.floor(fillAt(tFill / seconds) * cols)
      const tp = reduced ? 0 : t // the pattern stands still with reduced motion
      const tw = Math.floor(t / led.twinkle.every)
      const roll = Math.floor(t / led.staticEvery)
      const half = Math.floor(t / led.staticEvery + 0.5)
      const head = t * spark.speed
      // The well glows in the edge colour around the edge (seen between the cells).
      if (!failed) {
        const { behind, ahead, reach } = led.glow
        const ex = (ox + edgeCol * pitch + cell / 2) * dpr
        const span = reach * pitch * dpr
        const g = ctx.createLinearGradient(ex - span, 0, ex + span, 0)
        for (let i = 0; i <= 10; i++) {
          const d = -1 + i / 5 // −1 … 1 of the reach
          const a = (d < 0 ? behind : ahead) * (1 - smooth(Math.abs(d)))
          g.addColorStop(i / 10, `rgba(${E[0]},${E[1]},${E[2]},${a.toFixed(3)})`)
        }
        ctx.fillStyle = g
        // Only across the cell rows: the well's margins above and below stay dark.
        ctx.fillRect(Math.max(0, ex - span), ys[0], span * 2, ys[rows - 1] + size - ys[0])
      }
      // Pulses on the bar: [centre, strength]. A pulse that reaches the edge rests on the
      // solid edge block for `hold` s at full strength, then fades over `fadeOut` s, as the
      // clip's do.
      const pulses: [number, number][] = []
      if (!reduced && !failed)
        for (let k = 0; ; k++) {
          const at = (t - pulse.first - k * pulse.every) * pulse.speed
          if (at < -4 * pulse.sigma) break
          const over = (at - edgeCol) / pulse.speed
          if (over < pulse.hold + pulse.fadeOut) pulses.push([Math.min(at, edgeCol), clamp01(1 - (over - pulse.hold) / pulse.fadeOut)])
        }
      const pulseAt = (c: number) => {
        let w = 0
        for (const [p, s] of pulses) w += s * Math.exp(-((c - p) ** 2) / (2 * pulse.sigma ** 2))
        return Math.min(1, w)
      }

      for (let r = 0; r < rows; r++) {
        const x = pat.offset + pat.speed * tp + pat.wave.amp * Math.sin((2 * Math.PI * (r + pat.wave.speed * tp)) / pat.wave.rows + pat.wave.phase)
        const bayer = led.bayer[r % 4]
        for (let c = 0; c < cols; c++) {
          // The field's rounded corners: the clip leaves out its corner cells.
          if (c === 0 && (r === 0 || r === rows - 1)) continue
          const fade = clamp01((cols - 1 - c) / led.fade)
          if (fade <= 0) continue
          let col: number[]
          if (c <= edgeCol) {
            const back = edgeCol - c
            if (failed) {
              // Re-rolled every 6 frames, with about a third of the cells re-rolled
              // half-way between (the clip's static steps both ways).
              const n = hash(c, r, hash(c, r, 5) < 0.35 ? half + 1000 : roll)
              if (n < 0.34) col = mix(n < 0.05 ? mix(red, [255, 225, 232], 0.6) : red, well, 0.5 * (1 - hash(c, r, roll + 3)))
              else col = mix(dark, red, 0.12 + 0.1 * hash(c, r, roll + 9))
            } else if (back < led.solid.length) {
              col = mix(mix(E, C, led.solid[back]), toward, pulse.lit * pulseAt(c))
            } else {
              const density = 0.5 + 0.5 * Math.cos((2 * Math.PI * (c - x)) / pat.period)
              const lit = density * 16 > bayer[c % 4] + 0.5
              const w = pulseAt(c)
              col = lit ? mix(C, toward, pulse.lit * w) : mix(gap, toward, pulse.gap * w)
            }
          } else if (failed) {
            col = mix(dark, red, 0.1)
            if (hash(c, r, roll) < 0.22) col = mix(dark, red, 0.22 + 0.2 * hash(c, r, roll + 4))
            col = mix(well, col, 0.8)
          } else {
            const ahead = c - edgeCol
            col = mix(grey, E, led.haze.mix * (1 - smooth(clamp01((ahead - 1) / led.haze.reach))))
            if (!reduced && hash(c, r, tw) < led.twinkle.share) col = twinkle
            // The spark: a comet from 4 cells behind its head to 2 ahead.
            const i = c - head + 4
            if (!reduced && i >= 0 && i <= spark.trail.length - 1) {
              const j = Math.min(Math.floor(i), spark.trail.length - 2)
              const w = spark.trail[j] + (spark.trail[j + 1] - spark.trail[j]) * (i - j)
              col = mix(col, E, w)
            }
          }
          if (fade < 1) col = mix(well, col, fade)
          ctx.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`
          ctx.fillRect(xs[c], ys[r], size, size)
        }
      }
    }
    layout()
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={ref} aria-hidden className="absolute top-0 left-0 [image-rendering:pixelated]" />
}
