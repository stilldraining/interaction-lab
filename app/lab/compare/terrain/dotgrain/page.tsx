"use client"

import { useEffect, useMemo, useRef, useState } from "react"

import { DitherImage } from "@/components/lab-vendor/dotgrain/compare/dither-image"
import { buildMap, type Cell } from "@/components/green-dot-terrain/round-1/terrain-map"
import { flash, grid, palette, twinkle } from "@/components/green-dot-terrain/round-1/terrain-config"
import { hash } from "@/components/green-dot-terrain/noise"

// Each layer is one dotgrain DitherImage: an 80 x 100 luminance image (one value per
// cell) that dotgrain's engine turns into a 2-colour ordered dither at one mark per
// cell. Marks are squares, so each layer is masked to round dots of its own size.
const W = 1080
const H = 1350
const LAG = 0.05 // s of look-ahead, if the image decode lags the clock

const key = (colour: string, size: number) => `${colour}|${size}`

function toUrl(values: Float32Array | Uint8Array): string {
  const c = document.createElement("canvas")
  c.width = grid.cols
  c.height = grid.rows
  const ctx = c.getContext("2d")!
  const img = ctx.createImageData(grid.cols, grid.rows)
  for (let i = 0; i < values.length; i++) {
    const v = Math.round(Math.min(1, Math.max(0, values[i])) * 255)
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v
    img.data[i * 4 + 3] = 255
  }
  ctx.putImageData(img, 0, 0)
  return c.toDataURL("image/png")
}

function mask(d: number): string {
  const r = d / 2
  const g = `radial-gradient(circle at 50% 50%, #000 ${r - 0.4}px, transparent ${r + 0.5}px)`
  return g
}

// Chance (0..1) a land cell is white under the flash at time t: the dither pattern in
// dotgrain turns this into the dithered edge.
function flashP(cell: Cell, t: number): number {
  const range = flash.to - flash.from
  let best = 0
  for (const start of flash.starts) {
    const s = t - start
    if (s < 0 || s > flash.sweep + flash.linger * 3) continue
    const p = Math.min(1, s / flash.sweep)
    const level = flash.from + range * p ** 1.25
    const width = flash.width * Math.sin(Math.PI * p) ** 2
    const d = level - cell.flashAt
    if (d < 0) continue
    let v: number
    if (d < flash.soft) v = d / flash.soft
    else if (d < width) v = 1
    else {
      const since = Math.max(0, d - width) / (range / flash.sweep) + Math.max(0, s - flash.sweep)
      v = Math.exp(-since / flash.linger)
    }
    best = Math.max(best, v)
  }
  return best
}

const LIT = 0.022
const YELLOW = 0.3
const SIZES: [string, number][] = [["full", 11], ["small", 6], ["tiny", 3.5]]

function Layer({ src, colour, size }: { src: string; colour: string; size: number }) {
  return (
    <div
      className="absolute left-0 top-0 mix-blend-lighten"
      style={{
        width: W,
        height: H,
        maskImage: mask(size),
        maskSize: `${grid.pitch}px ${grid.pitch}px`,
        WebkitMaskImage: mask(size),
        WebkitMaskSize: `${grid.pitch}px ${grid.pitch}px`,
        transform: "translate(0.75px,-0.75px)",
      }}
    >
      <DitherImage
        src={src}
        alt=""
        width={W}
        height={H}
        mode="dither"
        pattern="blueNoise"
        cell={grid.pitch}
        palette={[palette.ground, colour]}
        speed={0}
        contrast={1}
        threshold={0.5}
        className="size-full"
      />
    </div>
  )
}

export default function Page() {
  const cells = useMemo(() => buildMap(), [])
  const t0 = useRef<number | null>(null)
  const [tick, setTick] = useState(0) // in 1/40 s
  const [mounted, setMounted] = useState(false)
  // eslint-disable-next-line react-hooks/set-state-in-effect -- comparison trial build, kept as it was judged
  useEffect(() => setMounted(true), [])

  // Static layers: one image per (colour, size) group.
  const statics = useMemo(() => {
    if (!mounted) return []
    const groups = new Map<string, { colour: string; size: number; v: Float32Array }>()
    cells.forEach((c, i) => {
      if (!c.size) return
      const k = key(c.colour, c.size)
      let g = groups.get(k)
      if (!g) groups.set(k, (g = { colour: c.colour, size: c.size, v: new Float32Array(cells.length) }))
      g.v[i] = 1
    })
    return [...groups.values()].map((g) => ({ ...g, src: toUrl(g.v) }))
  }, [cells, mounted])

  useEffect(() => {
    t0.current = performance.now()
    let raf = 0
    const loop = () => {
      const t = (performance.now() - (t0.current ?? 0)) / 1000
      setTick((p) => {
        const n = Math.floor((t + LAG) * 40)
        return n === p ? p : n
      })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const dynamic = useMemo(() => {
    if (!mounted) return []
    const t = tick / 40
    const step = Math.floor(t * twinkle.hz)
    const out: { src: string; colour: string; size: number; id: string }[] = []
    for (const [name, size] of SIZES) {
      const white = new Float32Array(cells.length)
      const yellow = new Float32Array(cells.length)
      cells.forEach((c, i) => {
        if (!c.land || !c.size || c.size !== size) return
        const fp = flashP(c, t)
        if (fp > 0) white[i] = fp
        const cycle = Math.floor((step + c.phase) / c.hold)
        const h = hash(i, cycle, 7)
        if (h < LIT) {
          if (h < LIT * YELLOW) yellow[i] = 1
          else white[i] = 1
        }
      })
      out.push({ id: `w-${name}`, src: toUrl(white), colour: palette.white, size })
      out.push({ id: `y-${name}`, src: toUrl(yellow), colour: palette.yellow, size })
    }
    return out
  }, [cells, tick, mounted])

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ background: palette.ground }}>
      <div className="absolute left-0 top-0" style={{ width: W, height: H, background: palette.ground }}>
        {statics.map((s) => (
          <Layer key={key(s.colour, s.size)} src={s.src} colour={s.colour} size={s.size} />
        ))}
        {dynamic.map((d) => (
          <Layer key={d.id} src={d.src} colour={d.colour} size={d.size} />
        ))}
      </div>
    </div>
  )
}
