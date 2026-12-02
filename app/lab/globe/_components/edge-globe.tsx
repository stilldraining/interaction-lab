"use client"

import createGlobe, { type Arc, type Globe } from "cobe"
import { animate, useMotionValue, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"

// cobe (Shu Ding): a WebGL dot-matrix globe. v2 has no render callback; we run
// the frame loop and call globe.update(). Requests fly from a hub as arcs that
// draw themselves (arc progress), the globe spins by drag or idles, and
// "Flatten" unrolls it into a map (cobe's flatten, sprung with Motion).

type Edge = { id: string; location: [number, number] }

const HUB: [number, number] = [51.51, -0.13] // London
const EDGES: Edge[] = [
  { id: "nyc", location: [40.71, -74.0] },
  { id: "sfo", location: [37.77, -122.42] },
  { id: "gru", location: [-23.55, -46.63] },
  { id: "fra", location: [50.11, 8.68] },
  { id: "bom", location: [19.08, 72.88] },
  { id: "sin", location: [1.35, 103.82] },
  { id: "nrt", location: [35.68, 139.69] },
  { id: "syd", location: [-33.87, 151.21] },
  { id: "jnb", location: [-26.2, 28.04] },
]

const VIOLET: [number, number, number] = [0.54, 0.36, 1]
const TEAL: [number, number, number] = [0.18, 0.89, 0.82]

export function EdgeGlobe() {
  const reduce = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const flatten = useMotionValue(0)
  const [flat, setFlat] = useState(false)
  const [frameMs, setFrameMs] = useState<number | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const size = canvas.clientWidth
    let phi = 0
    let velocity = 0
    let dragging: { x: number; phi: number } | null = null
    const start = performance.now()
    const timings: number[] = []

    const globe: Globe = createGlobe(canvas, {
      width: size * dpr,
      height: size * dpr,
      devicePixelRatio: dpr,
      phi: 0,
      theta: 0.25,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 8,
      mapBaseBrightness: 0,
      baseColor: [0.16, 0.14, 0.24],
      markerColor: TEAL,
      glowColor: [0.25, 0.18, 0.5],
      markers: [
        { id: "hub", location: HUB, size: 0.09, color: [1, 0.84, 0.44] },
        ...EDGES.map((e) => ({ id: e.id, location: e.location, size: 0.045 })),
      ],
      arcColor: VIOLET,
      arcWidth: 0.6,
      arcHeight: 0.25,
    })

    let frame = 0
    const draw = (now: number) => {
      const t0 = performance.now()
      const time = (now - start) / 1000
      if (!dragging && !reduce) {
        velocity *= 0.95
        phi += 0.0025 + velocity
      }
      // Each arc draws out, holds, then its tail chases its head away.
      const arcs: Arc[] = EDGES.map((e, i) => {
        const cycle = (time * 0.35 + i / EDGES.length) % 1
        const head = Math.min(1, cycle * 2.2)
        const tail = Math.max(0, cycle * 2.2 - 1.2)
        return { id: e.id, from: HUB, to: e.location, progress: reduce ? 1 : ([tail, head] as [number, number]) }
      })
      globe.update({ phi, arcs, flatten: flatten.get() })
      timings.push(performance.now() - t0)
      if (timings.length === 60) {
        const sorted = [...timings].sort((a, b) => a - b)
        setFrameMs(sorted[30])
        timings.length = 0
      }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    const down = (e: PointerEvent) => {
      dragging = { x: e.clientX, phi }
      canvas.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      if (!dragging) return
      const next = dragging.phi + (e.clientX - dragging.x) / 150
      velocity = (next - phi) * 0.3
      phi = next
    }
    const up = () => (dragging = null)
    canvas.addEventListener("pointerdown", down)
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerup", up)
    canvas.addEventListener("pointercancel", up)

    return () => {
      cancelAnimationFrame(frame)
      globe.destroy()
      canvas.removeEventListener("pointerdown", down)
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerup", up)
      canvas.removeEventListener("pointercancel", up)
    }
  }, [flatten, reduce])

  const toggle = () => {
    const next = !flat
    setFlat(next)
    if (reduce) flatten.set(next ? 1 : 0)
    else animate(flatten, next ? 1 : 0, { type: "spring", stiffness: 70, damping: 16 })
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Globe of edge locations with requests flying from London"
        className="aspect-square w-full max-w-120 cursor-grab touch-none active:cursor-grabbing"
      />
      <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
        <Button variant="outline" size="sm" onClick={toggle}>
          {flat ? "Back to globe" : "Flatten to map"}
        </Button>
        <span aria-live="polite">
          {EDGES.length + 1} locations · update {frameMs === null ? "…" : `${frameMs.toFixed(2)} ms`} per frame
        </span>
      </div>
    </div>
  )
}
