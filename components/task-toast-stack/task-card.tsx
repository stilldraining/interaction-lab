"use client"

import { CircleCheck } from "lucide-react"
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "motion/react"
import { useId, useRef, useState } from "react"

import { DoneFace, OpenFace } from "@/components/task-toast-stack/card-face"
import type { TaskCard as Task } from "@/components/task-toast-stack/cards"
import { FilmRing } from "@/components/task-toast-stack/film-ring"
import { LensFilter } from "@/components/task-toast-stack/lens-filter"
import { card as size, doneHold, pill, pillLight, ring } from "@/components/task-toast-stack/toast-motion"

type Phase = "open" | "oval" | "orb" | "ring" | "done"

const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000))

type Props = {
  task: Task
  // Only the front card takes input, and only when the stack is settled.
  live: boolean
  onSkipPress: (down: boolean) => void
  onSkip: () => void
  onDoneStart: () => void
  onDone: () => void
}

// One card's contents. The front card runs the Done sequence itself: the pill
// squeezes into an orb, the orb bursts into the ring, and one Motion value (the
// ring's radius) drives the shader, the mask that hides the task, the mask that
// reveals the Done state and the lens that bends the text ahead of it.
export function TaskCard({ task, live, onSkipPress, onSkip, onDoneStart, onDone }: Props) {
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState<Phase>("open")
  const [pressed, setPressed] = useState(false)
  const [center, setCenter] = useState({ x: 0, y: 0 })
  const lensId = useId().replace(/:/g, "")
  const cardRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLButtonElement>(null)
  const skipFrom = useRef<DOMRect | null>(null)

  const radius = useMotionValue(0)
  const fade = useMotionValue(0)
  const speck = useMotionValue(0)
  const edge = useMotionValue(0)
  const doneBlur = useMotionValue(ring.doneBlur)
  const doneOpacity = useMotionValue(0)
  const cx = useMotionValue(0)
  const cy = useMotionValue(0)
  // The task disappears under the band; the Done state appears just behind it.
  const openMask = useMotionTemplate`radial-gradient(circle at ${cx}px ${cy}px, transparent calc(${radius}px - 6px), #000 calc(${radius}px + 8px))`
  const doneMask = useMotionTemplate`radial-gradient(circle at ${cx}px ${cy}px, #000 calc(${radius}px - 30px), transparent calc(${radius}px - 8px))`
  const doneFilter = useMotionTemplate`blur(${doneBlur}px)`

  const ringing = phase === "ring" || phase === "done"

  async function done() {
    const box = cardRef.current?.getBoundingClientRect()
    const b = pillRef.current?.getBoundingClientRect()
    if (!live || phase !== "open" || !box || !b) return
    onDoneStart()
    const x = b.left + b.width / 2 - box.left
    const y = b.top + b.height / 2 - box.top
    setCenter({ x, y })
    cx.set(x)
    cy.set(y)
    const corner = Math.max(Math.hypot(x, y), Math.hypot(size.width - x, y), Math.hypot(x, size.height - y))

    if (reduced) {
      radius.set(corner * 2)
      doneBlur.set(0)
      setPhase("done")
      animate(doneOpacity, 1, { duration: 0.2 })
      await wait(doneHold)
      onDone()
      return
    }

    setPhase("oval")
    await wait(pill.oval)
    setPhase("orb")
    // The orb sprays specks a frame before the ring shows.
    speck.set(1)
    animate(radius, pill.spray, { duration: pill.orb, ease: "linear" })
    await wait(pill.orb)

    const sweep = ring.toCorner * ring.overshoot ** 2
    doneBlur.set(ring.doneBlur)
    doneOpacity.set(1)
    setPhase("ring")
    // One animation per value: a second animate() on the same value cancels the first.
    animate(fade, [0, 1, 1, 0], { duration: sweep, times: [0, 0.03 / sweep, 1 - ring.fadeOut / sweep, 1], ease: "easeIn" })
    speck.set(1)
    // The radius follows the clip's law, r = corner × √(t / toCorner), carrying on
    // from where the spray left it.
    const t0 = ring.toCorner * (pill.spray / corner) ** 2
    animate(t0, t0 + sweep, {
      duration: sweep,
      ease: "linear",
      onUpdate: (t) => radius.set(corner * Math.sqrt(t / ring.toCorner)),
    })
    animate(edge, 1, { duration: ring.toCorner, ease: "easeOut" })
    animate(doneBlur, 0, { delay: ring.doneDelay, duration: ring.doneSharpen, ease: "easeOut" })
    animate(speck, 0.25, { delay: sweep, duration: 0.35, ease: "easeOut" })
    await wait(sweep)
    setPhase("done")
    await wait(doneHold - sweep)
    onDone()
  }

  const pillTarget =
    phase === "open"
      ? { scaleX: pressed ? pill.press.scaleX : 1, scaleY: pressed ? pill.press.scaleY : 1, opacity: live ? 1 : pillLight.from, filter: "blur(0px)" }
      : phase === "oval"
        ? { scaleX: 0.86, scaleY: 0.9, opacity: 1, filter: "blur(0.5px)" }
        : phase === "orb"
          ? { scaleX: pill.orbSize.width / 85, scaleY: pill.orbSize.height / 33, opacity: 1, filter: "blur(1.5px)" }
          : { scaleX: 0.95, scaleY: 1.05, opacity: 0, filter: "blur(4px)" }
  const pillTransition =
    phase === "open"
      ? pressed
        ? { type: "spring" as const, visualDuration: 0.1, bounce: 0 }
        : { opacity: { delay: live ? pillLight.delay : 0, duration: pillLight.duration }, default: { type: "spring" as const, visualDuration: 0.15, bounce: 0.2 } }
      : { duration: phase === "ring" ? 0.05 : 0.015, ease: "easeOut" as const }

  const actions = (
    <>
      <button
        type="button"
        tabIndex={live ? 0 : -1}
        disabled={!live || phase !== "open"}
        // The card sinks under the press and carries the button down, out from
        // under the finger. Capture the pointer so the release still counts, and
        // cancel only if it ends well away from where the button started.
        onPointerDown={(e) => {
          if (!live) return
          e.currentTarget.setPointerCapture(e.pointerId)
          skipFrom.current = e.currentTarget.getBoundingClientRect()
          onSkipPress(true)
        }}
        onPointerUp={(e) => {
          const r = skipFrom.current
          skipFrom.current = null
          onSkipPress(false)
          const near = r && e.clientX > r.left - 16 && e.clientX < r.right + 16 && e.clientY > r.top - 16 && e.clientY < r.bottom + 16
          if (near && live && phase === "open") onSkip()
        }}
        onPointerCancel={() => {
          skipFrom.current = null
          onSkipPress(false)
        }}
        // Keyboard (Enter or Space) arrives as a click with no pointer behind it.
        onClick={(e) => e.detail === 0 && live && phase === "open" && onSkip()}
        className="flex h-[33px] w-[56px] items-center justify-center rounded-full border border-white/[0.06] bg-toast-skip text-[14px] font-medium text-toast-skip-ink outline-none transition-colors hover:text-toast-title/80 focus-visible:ring-2 focus-visible:ring-toast-body"
      >
        Skip
      </button>
      <motion.button
        ref={pillRef}
        type="button"
        tabIndex={live ? 0 : -1}
        disabled={!live || phase !== "open"}
        onPointerDown={() => live && setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        onClick={done}
        initial={false}
        animate={pillTarget}
        transition={pillTransition}
        className="group relative flex h-[33px] w-[85px] items-center justify-center gap-[6px] rounded-full text-[15px] font-medium text-toast-done-ink outline-none focus-visible:ring-2 focus-visible:ring-toast-body"
      >
        {/* The pill's face greys, then darkens into the orb */}
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full"
          initial={false}
          animate={{ backgroundColor: phase === "open" ? "var(--toast-done)" : phase === "oval" ? "var(--toast-oval)" : "var(--toast-orb)" }}
          transition={{ duration: 0 }}
        />
        <motion.span
          className="relative flex items-center gap-[6px]"
          initial={false}
          animate={{ opacity: phase === "open" ? 1 : phase === "oval" ? 0.35 : 0 }}
          transition={{ duration: 0 }}
        >
          <CircleCheck className="size-4 transition-colors group-hover:text-toast-green" strokeWidth={2.2} />
          Done
        </motion.span>
      </motion.button>
    </>
  )

  return (
    <div ref={cardRef} className="absolute inset-0">
      {ringing && !reduced && <LensFilter id={lensId} size={{ w: size.width, h: size.height }} center={center} radius={radius} />}
      <motion.div
        className="absolute inset-0"
        aria-hidden={phase !== "open"}
        style={
          ringing
            ? reduced
              ? { opacity: 0, transition: "opacity 0.2s" }
              : { maskImage: openMask, WebkitMaskImage: openMask, filter: phase === "ring" ? `url(#${lensId})` : undefined }
            : undefined
        }
      >
        <OpenFace card={task} actions={actions} />
      </motion.div>
      {ringing && (
        <>
          <motion.div
            className="absolute inset-0"
            style={reduced ? { opacity: doneOpacity } : { maskImage: doneMask, WebkitMaskImage: doneMask, filter: doneFilter }}
          >
            <DoneFace card={task} layer="content" />
          </motion.div>
          <motion.div
            aria-hidden
            className="absolute inset-0"
            style={reduced ? { opacity: doneOpacity } : { maskImage: doneMask, WebkitMaskImage: doneMask }}
          >
            <DoneFace card={task} layer="model" />
          </motion.div>
        </>
      )}
      {(live || ringing) && !reduced && (
        <FilmRing
          size={{ w: size.width, h: size.height }}
          center={center}
          radius={radius}
          fade={fade}
          speck={speck}
          running={ringing}
        />
      )}
      {/* The edge stays lit once the ring has passed */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[16px] border border-white/20"
        style={{ opacity: edge }}
      />
    </div>
  )
}
