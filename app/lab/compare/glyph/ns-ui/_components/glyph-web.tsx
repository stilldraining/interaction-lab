"use client"
// Compare: violet glyph web with ns-ui background-ascii-dither (AsciiDitherMedia).
// The library draws every glyph (its ASCII ramp, in its own font) from a luminance
// image we feed it via `src`. Three layers = three colours. Cells and re-rolls are ours.

import { useEffect, useState } from "react"
import { AsciiDitherMedia } from "@/components/lab-vendor/ns-ui/background-ascii-dither"

const W = 1080
const H = 1350
const CELL = 21
const COLS = Math.ceil(W / CELL)
const ROWS = Math.ceil(H / CELL)
const STEP = 0.05 // seconds per glyph re-roll
const BAND = 1.3

function hash(x: number, y: number, s: number) {
  const v = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453
  return v - Math.floor(v)
}

function web(x: number, y: number, t: number) {
  const n =
    Math.sin(x * 0.31 + t * 0.2) +
    Math.sin(y * 0.27 - t * 0.15) +
    Math.sin((x + y) * 0.21 + t * 0.12) +
    Math.sin(Math.hypot(x - 26, y - 32) * 0.33 - t * 0.15)
  return Math.abs(n) / 4
}

function masks(t: number): string[] {
  const step = Math.floor(t / STEP)
  const cs = [0, 1, 2].map(() => {
    const c = document.createElement("canvas")
    c.width = COLS
    c.height = ROWS
    const ctx = c.getContext("2d")!
    return { c, ctx, img: ctx.createImageData(COLS, ROWS) }
  })
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (web(x, y, t) > BAND / 4) continue
      const r = hash(x, y, step)
      const layer = r < 0.66 ? 0 : r < 0.83 ? 1 : 2
      const lum = 0.55 + 0.45 * hash(x, y, step + 91)
      const v = Math.round(lum * 255)
      const i = (y * COLS + x) * 4
      const d = cs[layer].img.data
      d[i] = d[i + 1] = d[i + 2] = v
      d[i + 3] = 255
    }
  }
  return cs.map((l) => {
    // unlit pixels stay transparent black -> luminance 0 -> blank
    l.ctx.putImageData(l.img, 0, 0)
    return l.c.toDataURL()
  })
}

const COLORS = ["text-[#3c128d]", "text-[#ff15a1]", "text-[#00b08e]"]

export function GlyphWeb() {
  const [srcs, setSrcs] = useState<string[] | null>(null)

  useEffect(() => {
    const t0 = performance.now()
    let raf = 0
    let last = -1
    const tick = () => {
      const t = (performance.now() - t0) / 1000
      const k = Math.floor(t / STEP)
      if (k !== last) {
        last = k
        setSrcs(masks(t))
      }
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div
      className="fixed top-0 left-0 overflow-hidden bg-[#06010d] bg-[repeating-linear-gradient(45deg,transparent_0_4.2px,#201050_4.2px_5.2px)]"
      style={{ width: W, height: H }}
    >
      {srcs &&
        srcs.map((s, i) => (
          <div key={i} className={`absolute inset-0 ${COLORS[i]}`}>
            <AsciiDitherMedia mode="ascii" src={s} cellSize={CELL} cursorRadius={0} className="text-inherit!" />
          </div>
        ))}
    </div>
  )
}
