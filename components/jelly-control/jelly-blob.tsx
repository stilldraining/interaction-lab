"use client"

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Transition,
} from "motion/react"
import { useLayoutEffect, useRef } from "react"

import type { JellyMotion } from "@/components/jelly-control/jelly-control-motion"
import { cn } from "@/lib/utils"

type Edge = "left" | "right" | "top" | "bottom"
const edgeNames: Edge[] = ["left", "right", "top", "bottom"]

// The pill. It covers whatever `getTarget` returns, measured relative to its own
// container, and moves there edge by edge: the leading edge springs fast and the
// trailing edge lags, so it stretches across the gap and then contracts. With
// `motion.squash`, its height answers the stretch: thinner while stretched, a bulge
// while squeezed as it lands. `watch` changes whenever the target does.
// With `whole`, the pill is filling a container that is itself animating (the track
// as it gathers in): every edge uses that one spring and the squash fades out, so
// the pill and the track move as one piece.
export function JellyBlob({
  getTarget,
  watch,
  motion: settings,
  whole,
  className,
}: {
  getTarget: (container: HTMLElement) => HTMLElement | null | undefined
  watch: string
  motion: JellyMotion
  whole?: Transition
  className?: string
}) {
  const left = useMotionValue(0)
  const right = useMotionValue(0)
  const top = useMotionValue(0)
  const bottom = useMotionValue(0)
  const width = useTransform(() => right.get() - left.get())
  // The current move: where the pill set off from and where it is heading.
  const move = useRef({ fromCenter: 0, toCenter: 0, fromWidth: 0, toWidth: 0 })
  // Its resting length at this point in the move, eased from the old target's
  // length to the new one's as the centre travels.
  const restWidth = () => {
    const { fromCenter, toCenter, fromWidth, toWidth } = move.current
    const travel = toCenter - fromCenter
    if (Math.abs(travel) < 2 || !fromWidth) return toWidth
    const center = (left.get() + right.get()) / 2
    const progress = Math.min(1, Math.max(0, (center - fromCenter) / travel))
    return fromWidth + (toWidth - fromWidth) * progress
  }
  // 1 = full squash, 0 = none; eased out rather than switched off so it can't jump.
  const strength = useMotionValue(1)
  const squash = useTransform(() => {
    const rest = restWidth()
    const now = width.get()
    if (!settings.squash || rest <= 0 || now <= 0) return 1
    const [min, max] = settings.squashRange
    const full = Math.min(max, Math.max(min, (now / rest) ** -settings.squash))
    return full ** strength.get()
  })
  const height = useTransform(() => (bottom.get() - top.get()) * squash.get())
  const y = useTransform(
    () => (top.get() + bottom.get()) / 2 - height.get() / 2
  )
  const ref = useRef<HTMLDivElement>(null)
  const placed = useRef(false)
  const goal = useRef<Record<Edge, number>>({
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  })
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const container = ref.current?.parentElement
    if (!container) return
    const target = getTarget(container)
    if (!target) return
    const edges = { left, right, top, bottom }
    let springs: Record<Edge, Transition> | undefined
    if (whole) animate(strength, 0, { duration: 0.2, ease: "easeOut" })
    else strength.set(1)

    const go = () => {
      const base = container.getBoundingClientRect()
      const box = target.getBoundingClientRect()
      const next: Record<Edge, number> = {
        left: box.left - base.left,
        right: box.right - base.left,
        top: box.top - base.top,
        bottom: box.bottom - base.top,
      }
      if (!placed.current || reduced) {
        placed.current = true
        for (const edge of edgeNames) edges[edge].set(next[edge])
        goal.current = next
        move.current = {
          fromCenter: 0,
          fromWidth: 0,
          toCenter: (next.left + next.right) / 2,
          toWidth: next.right - next.left,
        }
        return
      }
      // Pick the springs once per move. Heading right: the right edge leads.
      // Heading left: the left edge leads.
      if (!springs) {
        const headingRight = next.left + next.right > left.get() + right.get()
        const { lead, trail } = settings
        springs = whole
          ? { left: whole, right: whole, top: whole, bottom: whole }
          : {
              left: headingRight ? trail : lead,
              right: headingRight ? lead : trail,
              top: trail,
              bottom: trail,
            }
        move.current.fromCenter = (left.get() + right.get()) / 2
        move.current.fromWidth = right.get() - left.get()
      }
      move.current.toCenter = (next.left + next.right) / 2
      move.current.toWidth = next.right - next.left
      // Retarget only the edges whose goal moved. Starting a new animation hands
      // over the current velocity, so a goal that drifts (the row growing under
      // it) doesn't restart the spring from rest.
      for (const edge of edgeNames) {
        if (Math.abs(next[edge] - goal.current[edge]) < 0.25) continue
        goal.current[edge] = next[edge]
        animate(edges[edge], next[edge], springs[edge])
      }
    }

    go()
    // Follow the target as it resizes, and as the row resizes around it (the close
    // circle grows while the bar opens, which pushes the options along).
    const observer = new ResizeObserver(go)
    observer.observe(target)
    if (target !== container) observer.observe(container)
    return () => observer.disconnect()
    // getTarget is read fresh whenever `watch` changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watch, reduced, settings, whole])

  return (
    <motion.div
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute rounded-full", className)}
      style={{ left, top: y, width, height }}
    />
  )
}
