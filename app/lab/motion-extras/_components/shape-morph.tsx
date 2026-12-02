"use client"

import { combine, interpolate, separate, type Interpolator } from "flubber"
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"

// The same five shapes morphed twice: left with flubber (which resamples both
// shapes to matching points, and splits or merges shapes), driven by a Motion
// spring; right with Motion's own `d` animation, which can only tween paths
// that share the same commands, so mismatched pairs jump.

type Step = { name: string; parts: string[] }

const star = (() => {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 15 : 34
    const a = (Math.PI / 5) * i - Math.PI / 2
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)} ${(52 + r * Math.sin(a)).toFixed(2)}`)
  }
  return `M${pts.join(" L")} Z`
})()

const STEPS: Step[] = [
  { name: "play", parts: ["M32 20 L80 50 L32 80 Z"] },
  { name: "pause", parts: ["M28 22 H44 V78 H28 Z", "M56 22 H72 V78 H56 Z"] },
  { name: "stop", parts: ["M24 24 H76 V76 H24 Z"] },
  { name: "star", parts: [star] },
  { name: "circle", parts: ["M50 18 A32 32 0 1 1 49.99 18 Z"] },
]

// Pick the flubber call that fits the number of shapes on each side.
function interpolatorFor(from: Step, to: Step): Interpolator {
  const opts = { maxSegmentLength: 2, single: true }
  if (from.parts.length === 1 && to.parts.length === 1) return interpolate(from.parts[0], to.parts[0], opts)
  if (from.parts.length === 1) return separate(from.parts[0], to.parts, opts)
  if (to.parts.length === 1) return combine(from.parts, to.parts[0], opts)
  return (t: number) => (t < 0.5 ? from.parts : to.parts).join(" ")
}

export function ShapeMorph() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [auto, setAuto] = useState(true)
  const progress = useMotionValue(1)
  const pathRef = useRef<SVGPathElement>(null)
  const interp = useRef<Interpolator>(() => STEPS[0].parts.join(" "))
  const previous = useRef(0)

  useMotionValueEvent(progress, "change", (t) => pathRef.current?.setAttribute("d", interp.current(t)))

  useEffect(() => {
    if (previous.current === index) return
    interp.current = interpolatorFor(STEPS[previous.current], STEPS[index])
    previous.current = index
    progress.set(0)
    if (reduce) progress.set(1)
    else animate(progress, 1, { type: "spring", stiffness: 260, damping: 22 })
  }, [index, progress, reduce])

  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setIndex((i) => (i + 1) % STEPS.length), 1500)
    return () => clearInterval(id)
  }, [auto])

  const current = STEPS[index]

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-4">
      <div className="grid w-full grid-cols-2 gap-4">
        <figure className="flex flex-col items-center gap-2">
          <svg viewBox="0 0 100 100" className="size-48 rounded-2xl border border-border bg-muted/20" aria-hidden="true">
            <path ref={pathRef} d={STEPS[0].parts.join(" ")} className="fill-foreground" />
          </svg>
          <figcaption className="font-mono text-xs text-muted-foreground">flubber + Motion spring</figcaption>
        </figure>
        <figure className="flex flex-col items-center gap-2">
          <svg viewBox="0 0 100 100" className="size-48 rounded-2xl border border-border bg-muted/20" aria-hidden="true">
            <motion.path
              initial={false}
              animate={{ d: current.parts.join(" ") }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 22 }}
              className="fill-foreground"
            />
          </svg>
          <figcaption className="font-mono text-xs text-muted-foreground">Motion animate d only</figcaption>
        </figure>
      </div>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setAuto(false)
            setIndex((i) => (i + 1) % STEPS.length)
          }}
        >
          Next shape
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setAuto((a) => !a)}>
          {auto ? "Pause cycle" : "Resume cycle"}
        </Button>
        <span className="font-mono text-xs text-muted-foreground" aria-live="polite">
          now: {current.name}
        </span>
      </div>
    </div>
  )
}
