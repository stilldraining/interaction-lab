"use client"

import { CircleCheck } from "lucide-react"
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useIsPresent,
  useReducedMotion,
  useTransform,
} from "motion/react"
import { useEffect, useId, useRef, useState } from "react"

import { DoneFace, OpenFace } from "@/components/task-toast-stack/card-face"
import type { TaskCard as Task } from "@/components/task-toast-stack/cards"
import { FilmRing } from "@/components/task-toast-stack/film-ring"
import { LensFilter } from "@/components/task-toast-stack/lens-filter"
import { PullFilter } from "@/components/task-toast-stack/pull-filter"
import { card as size, doneExit, doneHold, greyBeat, orbBeat, pillLight, ring, specks, squeeze } from "@/components/task-toast-stack/toast-motion"

type Phase = "open" | "squeeze" | "grey" | "orb" | "ring" | "done"

const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000))
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

type Props = {
  task: Task
  // The front card shows its content; the sheets behind are blank.
  front: boolean
  // Only the front card takes input, and only when the stack is settled.
  live: boolean
  // When this card came to the front by a Skip, its content waits for the old
  // card's slow fall before fading in.
  contentDelay: number
  onSkip: () => void
  onDoneStart: () => void
  onDone: () => void
}

// One card. The front card runs the Done sequence itself:
//   the pill squeezes like goo while the card's content is pulled toward it;
//   a grey beat; a dark "black hole" pill in a spray of specks, where the ring is born;
//   the ring sweeps the card on the clip's √t law, bending the text ahead of it;
//   the Done state shows behind it, blurred near the band and sharp further in;
//   the border charges as the ring crosses it and stays lit; leftover specks drift out.
export function TaskCard({ task, front, live, contentDelay, onSkip, onDoneStart, onDone }: Props) {
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState<Phase>("open")
  const [center, setCenter] = useState({ x: 0, y: 0 })
  const ids = useId().replace(/:/g, "")
  const pullId = `pull${ids}`
  const lensId = `lens${ids}`
  const gooId = `goo${ids}`
  const cardRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLButtonElement>(null)

  const radius = useMotionValue(0)
  const fade = useMotionValue(0)
  const speck = useMotionValue(0)
  const spread = useMotionValue(1)
  const pull = useMotionValue(0)
  const lag = useMotionValue(ring.sharpLag)
  const badgeBlur = useMotionValue(8)
  const rim = useMotionValue(0)
  const doneOpacity = useMotionValue(0)
  const settleIn = useMotionValue(ring.settleFrom)
  // When the finished card leaves, its content fades first, fast.
  const present = useIsPresent()
  useEffect(() => {
    if (present || phase !== "done") return
    // The lit rim and any last specks go with it.
    for (const v of [settleIn, rim, speck]) animate(v, doneExit.content.map((c) => c * v.get()), { duration: doneExit.duration, times: doneExit.times, ease: "linear" })
  }, [present, phase, settleIn, rim, speck])
  const cx = useMotionValue(0)
  const cy = useMotionValue(0)

  // The Done state shows behind the band.
  // The old face dissolves into the glow as the band reaches it.
  const openMaskSoft = useMotionTemplate`radial-gradient(circle at ${cx}px ${cy}px, transparent calc(${radius}px - 6px), #000 calc(${radius}px + 42px))`
  const doneMask = useMotionTemplate`radial-gradient(circle at ${cx}px ${cy}px, #000 calc(${radius}px - 56px), transparent calc(${radius}px - 22px))`
  const sharpRadius = useTransform(() => radius.get() - lag.get())
  const sharpMask = useMotionTemplate`radial-gradient(circle at ${cx}px ${cy}px, #000 calc(${sharpRadius}px - 50px), transparent ${sharpRadius}px)`
  // The blurred layer only shows in the band between the sharp part and the ring,
  // so it never haloes the sharp text.
  const blurMask = useMotionTemplate`radial-gradient(circle at ${cx}px ${cy}px, transparent calc(${sharpRadius}px - 50px), #000 ${sharpRadius}px, #000 calc(${radius}px - 56px), transparent calc(${radius}px - 22px))`
  const rimMask = useMotionTemplate`radial-gradient(circle at ${cx}px ${cy}px, #000 calc(${radius}px - 4px), transparent calc(${radius}px + 10px))`
  const badgeFilter = useMotionTemplate`blur(${badgeBlur}px)`

  const ringing = phase === "ring" || phase === "done"
  const squeezeStart = useRef<number | null>(null)
  // A card arriving under a resting pointer shows no hover until the pointer moves.
  const [hoverReady, setHoverReady] = useState(false)

  // The squeeze starts under the press; the burst follows the release.
  function pressDone() {
    if (!live || phase !== "open" || reduced) return
    squeezeStart.current = performance.now()
    setPhase("squeeze")
    animate(pull, squeeze.pull, { duration: squeeze.duration, ease: "easeIn" })
  }
  function cancelPress() {
    if (phase !== "squeeze" || squeezeStart.current === null) return
    squeezeStart.current = null
    setPhase("open")
    animate(pull, 0, { duration: 0.15 })
  }

  async function done() {
    const box = cardRef.current?.getBoundingClientRect()
    const b = pillRef.current?.getBoundingClientRect()
    if (!live || (phase !== "open" && phase !== "squeeze") || !box || !b) return
    onDoneStart()
    // The card may be scaled by the page; work in its own CSS px.
    const k = size.width / box.width
    const x = (b.left + b.width / 2 - box.left) * k
    const y = (b.top + b.height / 2 - box.top) * k
    setCenter({ x, y })
    cx.set(x)
    cy.set(y)
    const corner = Math.max(Math.hypot(x, y), Math.hypot(size.width - x, y), Math.hypot(x, size.height - y))

    if (reduced) {
      radius.set(corner * 2)
    settleIn.set(1)
      lag.set(0)
      badgeBlur.set(0)
      rim.set(1)
      setPhase("done")
      animate(doneOpacity, 1, { duration: 0.2 })
      await wait(doneHold + 0.2)
      onDone()
      return
    }

    // 1. The squeeze (started on the press; a keyboard press starts it here), and the
    // gravity pull on the content.
    if (squeezeStart.current === null) pressDone()
    const squeezed = (performance.now() - (squeezeStart.current ?? performance.now())) / 1000
    squeezeStart.current = null
    await wait(Math.max(0, squeeze.duration - squeezed))
    // 2. A grey beat.
    setPhase("grey")
    await wait(greyBeat)
    // 3. The black hole: a round dark orb in a spray of specks.
    setPhase("orb")
    fade.set(0)
    radius.set(ring.orb)
    speck.set(1)
    await wait(orbBeat)

    // 4. The ring, born from it.
    setPhase("ring")
    const sCorner = (corner / ring.k) ** 2
    const sEnd = sCorner + ring.fadeAfterCorner
    fade.set(1)
    animate(pull, 0, { duration: ring.pull.release, ease: "easeOut" })
    animate(0, sEnd, {
      duration: sEnd,
      ease: "linear",
      onUpdate: (s) => {
        radius.set(ring.k * Math.sqrt(s))
        fade.set(1 - clamp01((s - sCorner) / ring.fadeAfterCorner))
      },
    })
    // The rim charges as the band crosses each edge.
    rim.set(1)
    animate(settleIn, 1, { delay: sCorner, duration: ring.settleIn, ease: "easeOut" })
    // The badge blooms in once the band has passed it.
    const sBadge = (Math.hypot(x - 39, y - 39) / ring.k) ** 2
    animate(badgeBlur, 0, { delay: Math.max(sBadge, sCorner) - 0.03, duration: 0.08, ease: "easeOut" })
    // The sharp layer catches up with the band only as the ring clears the card.
    animate(lag, 0, { delay: sCorner - 0.045, duration: 0.09, ease: "easeOut" })
    // Leftover specks drift out, slowing, and thin.
    animate(spread, specks.spread, { delay: sCorner * 0.6, duration: specks.drift + sCorner * 0.4, ease: "easeOut" })
    const speckLife = sEnd + specks.linger + doneHold
    animate(speck, [1, 1, 0.8, 0], { duration: speckLife, times: [0, sCorner / speckLife, (sEnd + specks.linger * 0.6) / speckLife, 1] })
    await wait(sEnd)
    setPhase("done")
    await wait(doneHold)
    onDone()
  }

  // The Done pill through the sequence. On a card that isn't live yet it's grey,
  // and lights once the card has settled.
  const pillTarget =
    phase === "open"
      ? { scaleX: 1, scaleY: 1, opacity: live ? 1 : pillLight.from }
      : phase === "squeeze" || phase === "grey"
        ? { scaleX: squeeze.scaleX, scaleY: squeeze.scaleY, opacity: 1 }
        : phase === "orb"
          ? { scaleX: 0.9, scaleY: 2.2, opacity: 0.9 }
          : { scaleX: 0.5, scaleY: 1.1, opacity: 0 }
  const pillTransition =
    phase === "squeeze"
      ? { duration: squeeze.duration, ease: [0.3, 0, 0.4, 1] as const }
      : phase === "open"
        ? { duration: pillLight.duration, ease: "easeOut" as const }
        : phase === "ring"
          ? { duration: 0.04 }
          : { duration: 0 }

  const actions = (
    <>
      <button
        type="button"
        tabIndex={live ? 0 : -1}
        disabled={!live || phase !== "open"}
        onClick={() => live && phase === "open" && onSkip()}
        onPointerMove={() => live && setHoverReady(true)}
        className={`flex h-[33px] w-[56px] items-center justify-center rounded-full border border-white/[0.06] bg-toast-skip text-[14px] font-medium text-toast-skip-ink outline-none transition-colors duration-100 focus-visible:ring-2 focus-visible:ring-toast-body ${hoverReady ? "enabled:hover:bg-toast-skip-hover enabled:hover:text-[#ececee]" : ""}`}
      >
        Skip
      </button>
      <motion.button
        ref={pillRef}
        type="button"
        tabIndex={live ? 0 : -1}
        // Still enabled while squeezed, so the release can fire the click.
        disabled={!live || (phase !== "open" && phase !== "squeeze")}
        onPointerDown={pressDone}
        onPointerLeave={cancelPress}
        onPointerMove={() => live && setHoverReady(true)}
        onClick={done}
        initial={false}
        animate={pillTarget}
        transition={pillTransition}
        className="group relative flex h-[33px] w-[85px] items-center justify-center rounded-full text-[15px] font-medium text-toast-done-ink outline-none focus-visible:ring-2 focus-visible:ring-toast-body"
      >
        <span aria-hidden className="absolute inset-0" style={phase === "squeeze" || phase === "grey" ? { filter: `url(#${gooId})` } : undefined}>
          {/* The pill's face: off-white, white on hover; grey; then the dark hole with a pink halo */}
          {/* Squeezed, the capsule rounds out into an ellipse. */}
          <motion.span
            initial={false}
            animate={{ borderRadius: phase === "open" ? squeeze.capsule : squeeze.ellipse }}
            transition={phase === "squeeze" ? { duration: squeeze.duration * 0.6, ease: "easeOut" } : { duration: 0 }}
            className={
              phase === "orb" || phase === "ring"
                ? "absolute inset-0 bg-[#121114]/80 blur-[6px]"
                : phase === "squeeze"
                  ? "absolute inset-0 bg-white"
                  : phase === "grey"
                  ? "absolute inset-0 bg-[radial-gradient(circle,#2a292c_0%,#7d7c80_55%,#a6a5a9_100%)] blur-[1.5px]"
                  : `absolute inset-0 bg-toast-done transition-colors duration-75 ${hoverReady && live ? "group-hover:bg-white" : ""}`
            }
          />
          <span className={phase === "orb" || phase === "ring" ? "hidden" : phase === "grey" ? "relative flex size-full items-center justify-center gap-[6px] opacity-60 blur-[1px]" : "relative flex size-full items-center justify-center gap-[6px]"}>
            <CircleCheck
              className={`size-4 transition-colors duration-75 ${phase !== "open" ? "text-toast-check-hover" : hoverReady && live ? "group-hover:text-toast-check-hover" : ""}`}
              strokeWidth={2.2}
            />
            Done
          </span>
          {/* The specks gather in a dotted circle on the pill, just before the burst. */}
          {phase === "grey" && <span className="absolute top-1/2 left-1/2 size-[37px] -translate-1/2 rounded-full border border-dotted border-white/60" />}
        </span>
      </motion.button>
    </>
  )

  return (
    <div ref={cardRef} className="absolute inset-0">
      {(phase === "squeeze" || phase === "grey" || phase === "orb" || phase === "ring") && (
        <>
          <PullFilter id={pullId} size={{ w: size.width, h: size.height }} center={center} strength={pull} />
        </>
      )}
      {/* The squeezed pill's outline wobbles like a liquid. */}
      {(phase === "squeeze" || phase === "grey") && (
        <svg aria-hidden className="pointer-events-none absolute size-0">
          <filter id={gooId} x="-20%" y="-40%" width="140%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={1} seed={3} />
            <feDisplacementMap in="SourceGraphic" scale={squeeze.wobble} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      )}
      {ringing && !reduced && <LensFilter id={lensId} size={{ w: size.width, h: size.height }} center={center} radius={radius} />}

      {/* The task. Blank on the sheets behind; its content fades in as it comes forward. */}
      <motion.div
        className="absolute inset-0"
        aria-hidden={phase !== "open"}
        initial={false}
        animate={{ opacity: front ? 1 : 0 }}
        transition={{ duration: 0.2, delay: front ? contentDelay : 0 }}
        style={
          ringing
            ? reduced
              ? { opacity: 0 }
              : {
                  maskImage: openMaskSoft,
                  WebkitMaskImage: openMaskSoft,
                  filter: phase === "ring" ? `url(#${pullId}) url(#${lensId})` : undefined,
                }
            : phase === "squeeze" || phase === "grey" || phase === "orb"
              ? { filter: `url(#${pullId})` }
              : undefined
        }
      >
        <OpenFace card={task} actions={actions} />
      </motion.div>

      {ringing && (
        <motion.div className="absolute inset-0" style={{ opacity: settleIn }}>
          {/* Behind the band: blurred near it... */}
          <motion.div
            className="absolute inset-0"
            style={reduced ? { opacity: doneOpacity } : { maskImage: blurMask, WebkitMaskImage: blurMask, filter: `blur(${ring.blur}px)` }}
          >
            <DoneFace card={task} layer="text" />
          </motion.div>
          {/* ...and sharp further in */}
          <motion.div
            className="absolute inset-0"
            style={reduced ? { opacity: doneOpacity } : { maskImage: sharpMask, WebkitMaskImage: sharpMask }}
          >
            <DoneFace card={task} layer="text" />
          </motion.div>
          <motion.div
            aria-hidden
            className="absolute inset-0"
            style={reduced ? { opacity: doneOpacity } : { maskImage: doneMask, WebkitMaskImage: doneMask, filter: badgeFilter }}
          >
            <DoneFace card={task} layer="badge" />
          </motion.div>
          <motion.div
            aria-hidden
            className="absolute inset-0"
            style={reduced ? { opacity: doneOpacity } : { maskImage: doneMask, WebkitMaskImage: doneMask }}
          >
            <DoneFace card={task} layer="model" />
          </motion.div>
        </motion.div>
      )}

      {/* Mounted from the start of the press, so the shader is ready (its mount is
          async) before the ring needs it. */}
      {(live || phase !== "open") && !reduced && (
        <FilmRing
          size={{ w: size.width, h: size.height }}
          center={center}
          radius={radius}
          fade={fade}
          speck={speck}
          spread={spread}
          running={ringing || phase === "orb"}
        />
      )}

      {/* The charged rim: lit as the band crosses each edge, then held. Grey, with
          gold at the top right and violet-pink at the bottom right. */}
      {ringing && (
        <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ opacity: rim, maskImage: rimMask, WebkitMaskImage: rimMask }}>
          <svg className="absolute inset-0 size-full overflow-visible" viewBox={`0 0 ${size.width} ${size.height}`}>
            <defs>
              <linearGradient id={`rimA${ids}`} x1="1" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#857f6a" />
                <stop offset="0.45" stopColor="#6e7570" />
                <stop offset="1" stopColor="#5d5c60" />
              </linearGradient>
              <linearGradient id={`rimB${ids}`} x1="1" y1="1" x2="0.4" y2="0.2">
                <stop offset="0" stopColor="#7d7290" />
                <stop offset="0.6" stopColor="#7d7290" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect x="0.5" y="0.5" width={size.width - 1} height={size.height - 1} rx={size.radius} fill="none" stroke={`url(#rimA${ids})`} strokeWidth="0.9" opacity="0.75" />
            <rect x="0.5" y="0.5" width={size.width - 1} height={size.height - 1} rx={size.radius} fill="none" stroke={`url(#rimB${ids})`} strokeWidth="0.9" opacity="0.75" />
          </svg>
        </motion.div>
      )}
    </div>
  )
}
