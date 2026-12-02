"use client"

import { Delaunay } from "d3-delaunay"
import { useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"

import { createNoise3D } from "@/components/ascii-field/simplex"

// Atlas study 6's violet look: tiny pink, teal and violet squares scattered
// along curving lines. Points drift through a noise flow field; d3-delaunay
// rebuilds their Voronoi diagram every frame, and each cell's edges are
// stroked as a dashed line of 2px squares on canvas 2D.

const COUNT = 320
const PALETTE = ["#ff5fc8", "#2de3d0", "#8a5cff"]

export function VoronoiScatter() {
  const reduce = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ms, setMs] = useState<number | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const dpr = window.devicePixelRatio || 1
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const noise = createNoise3D(5)
    let seed = 9
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
    const points = new Float64Array(COUNT * 2)
    for (let i = 0; i < COUNT; i++) {
      points[i * 2] = rand() * w
      points[i * 2 + 1] = rand() * h
    }
    const timings: number[] = []
    let frame = 0
    const start = performance.now()

    const draw = () => {
      const t0 = performance.now()
      const time = (t0 - start) / 1000
      if (!reduce) {
        for (let i = 0; i < COUNT; i++) {
          const x = points[i * 2]
          const y = points[i * 2 + 1]
          const a = noise(x * 0.004, y * 0.004, time * 0.05) * Math.PI * 2
          points[i * 2] = (x + Math.cos(a) * 0.45 + w) % w
          points[i * 2 + 1] = (y + Math.sin(a) * 0.45 + h) % h
          // The flow has sinks where points pile up; respawn a few each frame
          // so the cells stay evenly sized.
          if (rand() < 0.004) {
            points[i * 2] = rand() * w
            points[i * 2 + 1] = rand() * h
          }
        }
      }
      const voronoi = Delaunay.from(
        { length: COUNT },
        (_, i) => points[i * 2],
        (_, i) => points[i * 2 + 1],
      ).voronoi([0, 0, w, h])

      ctx.fillStyle = "#0b0614"
      ctx.fillRect(0, 0, w, h)
      ctx.lineWidth = 2
      ctx.lineCap = "butt"
      ctx.setLineDash([2, 5])
      for (let i = 0; i < COUNT; i++) {
        ctx.beginPath()
        voronoi.renderCell(i, ctx)
        ctx.strokeStyle = PALETTE[i % PALETTE.length]
        ctx.globalAlpha = 0.55 + 0.45 * Math.sin(time * 0.7 + i)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      ctx.setLineDash([])

      timings.push(performance.now() - t0)
      if (timings.length === 60) {
        const sorted = [...timings].sort((a, b) => a - b)
        setMs(sorted[30])
        timings.length = 0
      }
      if (!reduce) frame = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [reduce])

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Coloured squares scattered along drifting Voronoi cell edges"
        className="aspect-12/7 w-full max-w-180 rounded-2xl border border-border"
      />
      <p className="font-mono text-xs text-muted-foreground" aria-live="polite">
        {COUNT} points · d3-delaunay Voronoi + canvas draw {ms === null ? "…" : `${ms.toFixed(2)} ms`} per frame
      </p>
    </div>
  )
}
