"use client"

import { useReducedMotion } from "motion/react"
import { useEffect, useImperativeHandle, useRef, type ReactNode, type Ref } from "react"

import { cn } from "@/lib/utils"

import {
  aim,
  ballX,
  ballY,
  createCradle,
  D,
  grab,
  LEN,
  PIVOTS,
  press,
  release,
  snap,
  step,
  type Side,
} from "./cradle-sim"

export type CradleRigHandle = { kick: (side: Side) => void }

// Stage geometry, px. The switch passed as children positions itself with the
// matching Tailwind classes (see cradle-switch-classes.ts).
const CX = 320
const BAR_Y = 48

// The art half of the cradle switch: frame, wires and balls, plus the physics
// loop that also moves the switch's thumb. It knows nothing about the switch's
// accessible state; it reports a side when the thumb crosses the middle, and
// takes kick() when the switch changes for any other reason.
export function CradleRig({
  ref,
  initialOn,
  onCommit,
  children,
}: {
  ref?: Ref<CradleRigHandle>
  initialOn: boolean
  onCommit: (side: Side) => void
  children: ReactNode
}) {
  const reduce = useReducedMotion() ?? false
  const root = useRef<HTMLDivElement>(null)
  const sim = useRef(createCradle(initialOn))
  const commit = useRef(onCommit)
  const wake = useRef<() => void>(() => {})

  useEffect(() => {
    commit.current = onCommit
  })

  useImperativeHandle(ref, () => ({
    kick(side) {
      if (reduce) {
        snap(sim.current, side)
      } else {
        press(sim.current, side)
      }
      wake.current()
    },
  }))

  useEffect(() => {
    const el = root.current
    if (!el) return
    const balls = [...el.querySelectorAll<HTMLElement>("[data-cradle-ball]")]
    const wires = [...el.querySelectorAll<SVGLineElement>("[data-cradle-wire]")]
    const c = sim.current
    let frame = 0
    let last = 0

    const draw = () => {
      const thumb = el.querySelector<HTMLElement>("[data-cradle-thumb]")
      c.balls.forEach((b, i) => {
        const x = CX + ballX(b)
        const y = BAR_Y + ballY(b)
        balls[i].style.transform = `translate(${x - D / 2}px, ${y - D / 2}px)`
        wires[i].setAttribute("x2", String(x))
        wires[i].setAttribute("y2", String(y))
      })
      if (thumb) thumb.style.transform = `translateX(${c.x}px)`
    }

    const tick = (now: number) => {
      const elapsed = last ? (now - last) / 1000 : 0
      last = now
      const moving = step(c, elapsed, (side) => commit.current(side))
      draw()
      frame = moving ? requestAnimationFrame(tick) : 0
      if (!moving) last = 0
    }

    wake.current = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    draw()

    // Pull a ball out by dragging it; the angle comes from the pointer's
    // position around the ball's pivot.
    const onDown = (event: PointerEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-cradle-ball]")
      if (!target || reduce) return
      const i = balls.indexOf(target)
      target.setPointerCapture(event.pointerId)
      grab(c, i)
      wake.current()
      const move = (e: PointerEvent) => {
        const box = el.getBoundingClientRect()
        const dx = e.clientX - box.left - (CX + c.balls[i].pivot)
        const dy = e.clientY - box.top - BAR_Y
        aim(c, i, Math.atan2(dx, Math.max(dy, 1)))
      }
      const up = () => {
        release(c, i)
        target.removeEventListener("pointermove", move)
        target.removeEventListener("pointerup", up)
        target.removeEventListener("pointercancel", up)
      }
      target.addEventListener("pointermove", move)
      target.addEventListener("pointerup", up)
      target.addEventListener("pointercancel", up)
    }
    el.addEventListener("pointerdown", onDown)

    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener("pointerdown", onDown)
    }
  }, [reduce])

  return (
    <div ref={root} className="relative h-82 w-160 overflow-clip rounded-3xl bg-cradle-stage shadow-cradle-stage select-none">
      {/* Frame: a bar on two posts */}
      <div className="absolute top-10 left-10 h-2 w-140 rounded-full bg-cradle-bar" />
      <div className="absolute top-10 left-10 h-64 w-1.5 rounded-full bg-cradle-bar" />
      <div className="absolute top-10 right-10 h-64 w-1.5 rounded-full bg-cradle-bar" />
      <div className="absolute bottom-6 left-6 h-2 w-148 rounded-full bg-cradle-bar" />

      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
        {PIVOTS.map((pivot) => (
          <line
            key={pivot}
            data-cradle-wire=""
            x1={CX + pivot}
            y1={BAR_Y}
            x2={CX + pivot}
            y2={BAR_Y + LEN}
            className="stroke-cradle-wire"
            strokeWidth={1.25}
          />
        ))}
      </svg>

      {children}

      {PIVOTS.map((pivot) => (
        <div
          key={pivot}
          data-cradle-ball=""
          aria-hidden="true"
          className={cn(
            "absolute top-0 left-0 size-11 touch-none rounded-full bg-(image:--cradle-chrome) shadow-cradle-ball",
            !reduce && "cursor-grab active:cursor-grabbing",
          )}
        />
      ))}
    </div>
  )
}
