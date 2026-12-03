"use client"

import { useEffect, useMemo, useState } from "react"
import { DitheredLogo } from "@/components/lab-vendor/componentry/compare/dithered-logo"
import { buildMap, flashedAt, twinkleAt } from "@/components/green-dot-terrain/round-1/terrain-map"
import { grid, palette } from "@/components/green-dot-terrain/round-1/terrain-config"

// Componentry DitheredLogo, fed one 80 x 100 mask image per tone. The library
// dithers each mask (threshold 128, no blur: 1 pixel = 1 cell) and draws the marks.

const W = 80
const H = 100

function mask(on: (i: number) => boolean): string {
  const c = document.createElement("canvas")
  c.width = W
  c.height = H
  const ctx = c.getContext("2d")!
  ctx.fillStyle = "#000"
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = "#fff"
  for (let i = 0; i < W * H; i++) if (on(i)) ctx.fillRect(i % W, Math.floor(i / W), 1, 1)
  return c.toDataURL("image/png")
}

function Layer({ src, colour, size }: { src: string; colour: string; size: number }) {
  const ds = size / grid.pitch
  const half = (grid.pitch * ds) / 2
  if (!src) return null
  return (
    <DitheredLogo
      imageSrc={src}
      gridSize={H}
      scale={1.25}
      dotScale={ds}
      invert={false}
      threshold={128}
      blur={0}
      particleColor={colour}
      className="absolute left-0 top-0 h-[1350px] w-[1080px]"
      style={{ transform: `translate(${grid.offsetX - half}px, ${grid.offsetY - half}px)` }}
    />
  )
}

export default function Page() {
  const cells = useMemo(() => buildMap(), [])
  const [statics, setStatics] = useState<{ src: string; colour: string; size: number }[]>([])
  const [dyn, setDyn] = useState({ white: "", yellow: "" })

  useEffect(() => {
    const keys = new Map<string, { colour: string; size: number }>()
    cells.forEach((c) => c.size && keys.set(c.colour + "|" + c.size, { colour: c.colour, size: c.size }))
    // eslint-disable-next-line react-hooks/set-state-in-effect -- comparison trial build, kept as it was judged
    setStatics(
      [...keys.entries()].map(([k, v]) => ({
        ...v,
        src: mask((i) => cells[i].colour + "|" + cells[i].size === k),
      })),
    )
    const t0 = performance.now()
    let raf = 0
    let last = -1
    const tick = () => {
      const t = (performance.now() - t0) / 1000
      const step = Math.floor(t * 20)
      if (step !== last) {
        last = step
        const tw = Math.floor(t * 10)
        const white = new Array(W * H).fill(false)
        const yellow = new Array(W * H).fill(false)
        cells.forEach((c, i) => {
          if (flashedAt(c, t)) white[i] = true
          else {
            const k = twinkleAt(c, tw, i)
            if (k === palette.yellow) yellow[i] = true
            else if (k) white[i] = true
          }
        })
        setDyn({ white: mask((i) => white[i]), yellow: mask((i) => yellow[i]) })
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [cells])

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ background: palette.ground }}>
      <div className="absolute left-0 top-0 h-[1350px] w-[1080px]">
        {statics.map((s) => (
          <Layer key={s.colour + s.size} {...s} />
        ))}
        <Layer src={dyn.yellow} colour={palette.yellow} size={11} />
        <Layer src={dyn.white} colour="#dff0e0" size={11} />
      </div>
    </div>
  )
}
