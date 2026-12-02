"use client"

import { Check, RotateCcw } from "lucide-react"
import {
  animate,
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "motion/react"
import { parseAsFloat, parseAsStringLiteral, useQueryState } from "nuqs"
import { useLayoutEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

import { ringVariants, WipeRing } from "./wipe-ring"
import { wipeTiming } from "./wipe-theme"

type Phase = "open" | "orb" | "wiping" | "done"

// Atlas study 3's "Done" moment, as one part: the button collapses into an orb,
// the orb bursts into a thin-film ring, and the ring sweeps the card, revealing
// the done state behind its wavefront. The ring is a Paper shader; the reveal is
// a CSS radial mask driven by the same Motion value, so they stay locked.
export function DoneCard() {
  const [variant, setVariant] = useQueryState(
    "ring",
    parseAsStringLiteral(ringVariants).withDefault("film"),
  )
  // Lab-only: ?slow=4 plays the wipe four times slower, for tuning and screenshots.
  const [slow] = useQueryState("slow", parseAsFloat.withDefault(1))
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<Phase>("open")

  const cardRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [center, setCenter] = useState({ x: 0, y: 0 })

  const radius = useMotionValue(0)
  const fade = useMotionValue(0)
  const cx = useMotionValue(0)
  const cy = useMotionValue(0)
  // Reveal a little inside the wavefront, so the done state appears behind the
  // colour rather than ahead of it.
  const mask = useMotionTemplate`radial-gradient(circle at ${cx}px ${cy}px, #000 calc(${radius}px - 6px), transparent calc(${radius}px - 5px))`

  useLayoutEffect(() => {
    const card = cardRef.current
    if (!card) return
    const ro = new ResizeObserver(() => setSize({ w: card.offsetWidth, h: card.offsetHeight }))
    ro.observe(card)
    return () => ro.disconnect()
  }, [])

  const farCorner = (x: number, y: number) =>
    Math.max(Math.hypot(x, y), Math.hypot(size.w - x, y), Math.hypot(x, size.h - y), Math.hypot(size.w - x, size.h - y))

  async function markDone() {
    const card = cardRef.current
    const button = buttonRef.current
    if (!card || !button || phase !== "open") return
    // The button keeps its right edge as it shrinks, so the orb's centre is
    // half its height in from that edge.
    const c = card.getBoundingClientRect()
    const b = button.getBoundingClientRect()
    const x = b.right - c.left - b.height / 2
    const y = b.top - c.top + b.height / 2
    setCenter({ x, y })
    cx.set(x)
    cy.set(y)
    const reach = farCorner(x, y) + 40

    if (reduce) {
      radius.set(reach)
      setPhase("done")
      return
    }

    setPhase("orb")
    await new Promise((r) => setTimeout(r, wipeTiming.orb * slow * 1000))
    setPhase("wiping")
    radius.set(0)
    fade.set(1)
    await animate(radius, reach, { duration: wipeTiming.sweep * slow, ease: [0.22, 0.8, 0.3, 1] })
    setPhase("done")
    await animate(fade, 0, { duration: wipeTiming.fade * slow, ease: "easeOut" })
  }

  function reset() {
    radius.set(0)
    fade.set(0)
    setPhase("open")
  }

  const revealed = phase === "wiping" || phase === "done"

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        ref={cardRef}
        className="relative isolate w-88 overflow-clip rounded-2xl border border-wipe-line bg-wipe-card shadow-wipe-card"
      >
        {/* Open state. The card is overflow-clip, not overflow-hidden: hidden still makes
            a scroll container, and the SmokeRing variant's oversized layer scrolled it. */}
        <div className="flex flex-col gap-4 p-5">
          <div className="flex items-center gap-2 text-xs text-wipe-muted">
            <span className="size-1.5 rounded-full bg-wipe-busy shadow-[0_0_8px_var(--wipe-busy)]" />
            In progress · Opus 5.5
          </div>
          <div className="text-[15px] font-medium leading-snug text-wipe-ink">
            Retime the onboarding sequence
            <div className="mt-1 text-sm font-normal text-wipe-muted">4 files · 12 changes</div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-wipe-muted">Started 6 min ago</span>
            <motion.button
              ref={buttonRef}
              type="button"
              onClick={markDone}
              disabled={phase !== "open"}
              aria-label="Mark done"
              className="relative flex h-9 items-center justify-center overflow-hidden rounded-full bg-wipe-ink text-sm font-medium text-wipe-stage"
              initial={false}
              animate={
                phase === "open"
                  ? { width: 104, backgroundColor: "var(--wipe-ink)", scale: 1, opacity: 1 }
                  : phase === "orb"
                    ? { width: 36, backgroundColor: "var(--wipe-orb)", scale: 1, opacity: 1 }
                    : { width: 36, backgroundColor: "var(--wipe-orb)", scale: 1.6, opacity: 0 }
              }
              transition={
                phase === "wiping"
                  ? { duration: 0.18, ease: "easeOut" }
                  : { type: "spring", stiffness: 520, damping: 34 }
              }
            >
              <AnimatePresence initial={false} mode="popLayout">
                {phase === "open" ? (
                  <motion.span
                    key="label"
                    initial={{ opacity: 0, filter: "blur(4px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, filter: "blur(4px)", scale: 0.6 }}
                    transition={{ duration: 0.16 }}
                  >
                    Mark done
                  </motion.span>
                ) : (
                  // The orb: a dark bead with a turning iridescent sheen.
                  <motion.span
                    key="orb"
                    className="absolute inset-0.5 rounded-full bg-[conic-gradient(from_0deg,#ff7ad9,#7dffb2,#6fb6ff,#ff7ad9)] opacity-70 blur-[3px]"
                    initial={{ scale: 0.2, rotate: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    transition={{ scale: { duration: 0.2 }, rotate: { duration: 1.2, ease: "linear", repeat: Infinity } }}
                  />
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Done state, revealed behind the wavefront */}
        <motion.div
          aria-hidden={!revealed}
          className={cn(
            "absolute inset-0 flex flex-col gap-4 bg-wipe-card p-5",
            !revealed && "invisible",
          )}
          style={{ maskImage: mask, WebkitMaskImage: mask }}
        >
          <div className="flex items-center gap-2 text-xs text-wipe-done">
            <span className="flex size-4 items-center justify-center rounded-full bg-wipe-done text-wipe-card">
              <Check className="size-3" strokeWidth={3} />
            </span>
            Done · Just now
          </div>
          <div className="text-[15px] font-medium leading-snug text-wipe-muted">
            <span className="line-through decoration-wipe-muted/50">Retime the onboarding sequence</span>
            <div className="mt-1 text-sm font-normal">4 files · 12 changes</div>
          </div>
          <div className="text-xs text-wipe-muted">Finished in 6 min</div>
        </motion.div>

        {size.w > 0 && (
          <WipeRing
            variant={variant}
            size={size}
            center={center}
            radius={radius}
            fade={fade}
            active={phase === "wiping" || phase === "done"}
          />
        )}
      </div>

      <div className="flex items-center gap-3">
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          value={variant}
          onValueChange={(v) => v && setVariant(v as (typeof ringVariants)[number])}
        >
          <ToggleGroupItem value="film">Own GLSL on ShaderMount</ToggleGroupItem>
          <ToggleGroupItem value="smoke">Stock SmokeRing</ToggleGroupItem>
        </ToggleGroup>
        <Button variant="outline" size="sm" onClick={reset} disabled={phase === "open"}>
          <RotateCcw /> Reset
        </Button>
      </div>
    </div>
  )
}
