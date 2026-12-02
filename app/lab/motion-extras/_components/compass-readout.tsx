"use client"

import NumberFlow from "@number-flow/react"
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from "motion/react"
import { useRef, useState } from "react"

// Atlas study 2's parts minus the motion blur: a heading dial you drag round,
// which coasts on from a flick (projected throw + spring) and settles on the
// nearest 5°. The readout
// is NumberFlow, rolling each digit the way the dial turns (trend) and wrapping
// digits at 359 → 000 rather than rolling back through every number.

const POINTS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]
const TICKS = Array.from({ length: 72 }, (_, i) => i * 5)

const wrap360 = (deg: number) => ((Math.round(deg) % 360) + 360) % 360

export function CompassReadout() {
  const reduce = useReducedMotion()
  const rotation = useMotionValue(0) // dial rotation; heading is its negative
  const ringRotate = useTransform(rotation, (r) => r)
  const [heading, setHeading] = useState(0)
  const [trend, setTrend] = useState<1 | -1>(1)
  const dialRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ angle: number; last: number; t: number; v: number } | null>(null)

  const lastHeading = useRef(0)
  useMotionValueEvent(rotation, "change", (r) => {
    const next = wrap360(-r)
    if (next === lastHeading.current) return
    lastHeading.current = next
    // The dial turns opposite to the heading: turning it anticlockwise raises it.
    setTrend(rotation.getVelocity() < 0 ? 1 : -1)
    setHeading(next)
  })

  const angleAt = (e: React.PointerEvent) => {
    const box = dialRef.current!.getBoundingClientRect()
    return (Math.atan2(e.clientY - (box.top + box.height / 2), e.clientX - (box.left + box.width / 2)) * 180) / Math.PI
  }

  const onDown = (e: React.PointerEvent) => {
    rotation.stop()
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { angle: angleAt(e), last: rotation.get(), t: performance.now(), v: 0 }
  }
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    const a = angleAt(e)
    let delta = a - d.angle
    if (delta > 180) delta -= 360
    if (delta < -180) delta += 360
    d.angle = a
    const now = performance.now()
    const next = rotation.get() + delta
    d.v = ((next - d.last) / Math.max(1, now - d.t)) * 1000 // deg/s
    d.last = next
    d.t = now
    rotation.set(next)
  }
  const onUp = () => {
    const d = drag.current
    drag.current = null
    if (!d) return
    const snap = (v: number) => Math.round(v / 5) * 5
    if (reduce) {
      rotation.set(snap(rotation.get()))
      return
    }
    // Project where the throw would coast to, snap that to 5°, and spring there
    // carrying the release speed. (type: "inertia" with modifyTarget left a
    // slow release unsnapped in testing, at 272°.)
    const projected = rotation.get() + d.v * 0.35
    animate(rotation, snap(projected), { type: "spring", velocity: d.v, stiffness: 90, damping: 18 })
  }

  const point = POINTS[Math.round(heading / 45) % 8]

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-baseline gap-3 font-mono">
        <NumberFlow
          value={heading}
          trend={trend}
          digits={{ 0: { max: 9 }, 1: { max: 9 }, 2: { max: 3 } }}
          format={{ minimumIntegerDigits: 3, useGrouping: false }}
          suffix="°"
          className="text-5xl font-semibold tabular-nums text-foreground"
        />
        <span className="w-8 text-sm text-muted-foreground">{point}</span>
      </div>
      <div
        ref={dialRef}
        role="slider"
        aria-label="Heading"
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={heading}
        aria-valuetext={`${heading} degrees ${point}`}
        tabIndex={0}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 15 : 5
          if (e.key === "ArrowRight" || e.key === "ArrowUp") rotation.set(rotation.get() - step)
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") rotation.set(rotation.get() + step)
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="relative size-72 cursor-grab touch-none select-none rounded-full border border-border bg-muted/20 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:cursor-grabbing"
      >
        {/* fixed needle */}
        <div className="absolute top-1 left-1/2 z-10 h-10 w-0.5 -translate-x-1/2 rounded-full bg-amber-400" />
        <motion.svg viewBox="-100 -100 200 200" className="size-full" style={{ rotate: ringRotate }}>
          {TICKS.map((deg) => (
            <line
              key={deg}
              x1={0}
              y1={-92}
              x2={0}
              y2={deg % 45 === 0 ? -80 : deg % 15 === 0 ? -85 : -88}
              transform={`rotate(${deg})`}
              className={deg % 45 === 0 ? "stroke-foreground" : "stroke-muted-foreground"}
              strokeWidth={deg % 45 === 0 ? 1.6 : 0.8}
            />
          ))}
          {POINTS.map((p, i) => (
            <text
              key={p}
              transform={`rotate(${i * 45}) translate(0 -66)`}
              textAnchor="middle"
              dominantBaseline="middle"
              className={i === 0 ? "fill-amber-400 text-[11px] font-semibold" : "fill-muted-foreground text-[9px]"}
            >
              {p}
            </text>
          ))}
        </motion.svg>
      </div>
      <p className="text-xs text-muted-foreground">Drag the dial and flick it, or focus it and use the arrow keys</p>
    </div>
  )
}
