"use client"

import { contours } from "d3-contour"
import { useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"

import { createNoise3D } from "@/components/ascii-field/simplex"

// Live vector contours: drifting simplex noise on a coarse grid, traced into
// iso-lines by d3-contour (marching squares) every frame and drawn as SVG
// paths. The pointer pushes a bump into the field, so the lines bend round it.
// d3 does only the maths; the paths are written straight to the DOM.

const W = 720
const H = 420
const COLS = 96 // grid samples; the SVG scales them up
const ROWS = 56
const LEVELS = [-0.5, -0.3, -0.1, 0.1, 0.3, 0.5, 0.7]
const COLORS = ["#ff70ae", "#e07ad0", "#b48af0", "#70a8ff", "#7cc9e8", "#b8d98a", "#ffd670"]

// GeoJSON MultiPolygon rings in grid units to an SVG path in view units.
function toPath(coordinates: number[][][][]) {
  const sx = W / (COLS - 1)
  const sy = H / (ROWS - 1)
  let d = ""
  for (const polygon of coordinates) {
    for (const ring of polygon) {
      ring.forEach(([x, y], i) => {
        d += `${i ? "L" : "M"}${(x * sx).toFixed(1)} ${(y * sy).toFixed(1)}`
      })
      d += "Z"
    }
  }
  return d
}

export function ContourField() {
  const reduce = useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const [ms, setMs] = useState<number | null>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const paths = [...svg.querySelectorAll<SVGPathElement>("[data-level]")]
    const noise = createNoise3D(11)
    const values = new Float64Array(COLS * ROWS)
    const gen = contours().size([COLS, ROWS]).thresholds(LEVELS)
    const pointer = { x: -1, y: -1, strength: 0 }
    const timings: number[] = []
    let frame = 0
    const start = performance.now()

    const draw = () => {
      const t0 = performance.now()
      const time = (t0 - start) / 1000
      pointer.strength += ((pointer.x >= 0 ? 1 : 0) - pointer.strength) * 0.08
      for (let j = 0; j < ROWS; j++) {
        for (let i = 0; i < COLS; i++) {
          let v = noise(i * 0.045, j * 0.06, reduce ? 0 : time * 0.08)
          if (pointer.strength > 0.01) {
            const dx = (i - pointer.x) / 9
            const dy = (j - pointer.y) / 9
            v += 0.9 * pointer.strength * Math.exp(-(dx * dx + dy * dy))
          }
          values[j * COLS + i] = v
        }
      }
      const shapes = gen(Array.from(values))
      shapes.forEach((shape, k) => paths[k]?.setAttribute("d", toPath(shape.coordinates)))

      timings.push(performance.now() - t0)
      if (timings.length === 60) {
        const sorted = [...timings].sort((a, b) => a - b)
        setMs(sorted[30])
        timings.length = 0
      }
      if (!reduce) frame = requestAnimationFrame(draw)
    }

    const move = (e: PointerEvent) => {
      const box = svg.getBoundingClientRect()
      pointer.x = ((e.clientX - box.left) / box.width) * (COLS - 1)
      pointer.y = ((e.clientY - box.top) / box.height) * (ROWS - 1)
      if (reduce) draw()
    }
    const leave = () => {
      pointer.x = -1
      if (reduce) draw()
    }
    svg.addEventListener("pointermove", move)
    svg.addEventListener("pointerleave", leave)
    draw()
    return () => {
      cancelAnimationFrame(frame)
      svg.removeEventListener("pointermove", move)
      svg.removeEventListener("pointerleave", leave)
    }
  }, [reduce])

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Contour lines over a drifting field; move the pointer to push the lines aside"
        className="w-full max-w-180 rounded-2xl border border-border bg-[#0a0b10]"
      >
        {LEVELS.map((level, k) => (
          <path key={level} data-level={level} fill="none" stroke={COLORS[k]} strokeWidth={1.2} strokeLinejoin="round" />
        ))}
      </svg>
      <p className="font-mono text-xs text-muted-foreground" aria-live="polite">
        {COLS}×{ROWS} samples · {LEVELS.length} levels · d3-contour + path build{" "}
        {ms === null ? "…" : `${ms.toFixed(2)} ms`} per frame
      </p>
    </div>
  )
}
