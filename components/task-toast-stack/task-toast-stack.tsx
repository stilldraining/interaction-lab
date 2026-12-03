"use client"

import { AnimatePresence, motion, MotionConfig, type Variants } from "motion/react"
import { useState } from "react"

import { cards } from "@/components/task-toast-stack/cards"
import { TaskCard } from "@/components/task-toast-stack/task-card"
import { cn } from "@/lib/utils"
import {
  card,
  depth,
  doneArrive,
  doneExit,
  advanceAfterSkip,
  advanceDuration,
  advanceEase,
  fanIn,
  fanOut,
  look,
  skipArrive,
  skipFall,
  tiltOf,
  visibleBehind,
} from "@/components/task-toast-stack/toast-motion"

type Exit = "skip" | "done"

const total = skipFall.slow + skipFall.tail
const slowShare = skipFall.slow / total

// How a card leaves. Skip: a fall from the click, slow at first, then on down behind
// the new card, tipping a little, blurring and fading. Done: a quiet fade where it stands.
const leave: Variants = {
  exit: (kind: Exit) =>
    kind === "skip"
      ? {
          // Sharp through the slow start, then blurring, tipping clockwise and going
          // see-through, its pills a ghost below the new card until ~0.37 s.
          y: [0, skipFall.slowY, skipFall.y],
          rotate: [0, 0.3, skipFall.rotate],
          scale: [1, 0.99, skipFall.scale],
          filter: [look(1, 0), look(1, 0), look(1, skipFall.blur)],
          opacity: [1, 1, 0],
          // It stays in front of the new card, see-through as it goes.
          transition: {
            duration: total,
            times: [0, slowShare, 1],
            ease: ["easeIn", "easeOut"],
            opacity: { duration: total, times: [0, slowShare, 1], ease: ["linear", [0.2, 0, 0.7, 1]] },
            // It blurs fast once it drops.
            filter: { duration: total, times: [0, slowShare, 1], ease: ["linear", [0.25, 0.6, 0.4, 1]] },
          },
        }
      : {
          // It dims to about a third, lingers faint, then goes.
          // The whole card goes see-through, fast at first (~0.78 a frame), the sheet
          // behind showing through it.
          opacity: doneExit.content,
          filter: [look(1, 0), look(0.95, 0.3), look(0.9, 0.6), look(0.85, 1), look(0.8, 1.4), look(0.75, 2)],
          scale: doneExit.scale,
          transition: { duration: doneExit.duration, times: doneExit.times, ease: "linear" },
        },
}

// A queue of task cards in a depth stack (a1x45h's "toasts with depth"). Only the
// front card is live. The pile fans out while the pointer is on the card. Skip is a
// shrug; Done is a celebration: the card squeezes into a black hole that bursts into
// a soap-film ring, which sweeps it into its Done state; that holds, then fades.
export function TaskToastStack() {
  const [index, setIndex] = useState(0)
  const [lastExit, setLastExit] = useState<Exit>("skip")
  const [busy, setBusy] = useState(false)
  const [fanned, setFanned] = useState(false)
  // A new roll of the sheets' tilts on every hover.
  // Seeded per page load, so a reload doesn't repeat the same fan.
  const [roll, setRoll] = useState(() => Math.floor(Math.random() * 997))
  // The stack is moving up one place after a Skip or a Done.
  const [advancing, setAdvancing] = useState(false)

  function advance(kind: Exit) {
    setLastExit(kind)
    setIndex((i) => i + 1)
    setAdvancing(true)
    // Live (and its Done pill lit) once the new card has settled.
    const settled = kind === "skip" ? skipFall.slow + 0.06 : doneArrive.move + 0.05
    setTimeout(() => setBusy(false), settled * 1000)
    setTimeout(() => setAdvancing(false), ((kind === "skip" ? advanceAfterSkip : doneArrive.move) + advanceDuration + 0.05) * 1000)
  }

  const front = cards[index]

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-svh items-center justify-center overflow-hidden bg-toast-stage p-4 font-['Toast_Sans',ui-sans-serif,system-ui,sans-serif] antialiased">
        <p className="sr-only" aria-live="polite">
          {front ? `${front.title}. ${front.body.replaceAll("`", "")}` : "All caught up"}
        </p>
        <div
          // The clip's card sits ~2.7 px below the middle of the page.
          className="relative translate-y-[2.7px]"
          style={{ width: card.width, height: card.height }}
          // The pile fans while the pointer is on the card.
          onPointerEnter={() => {
            setFanned(true)
            setRoll((r) => r + 1)
          }}
          onPointerLeave={() => setFanned(false)}
        >
          <AnimatePresence custom={lastExit} initial={false}>
            {cards.slice(index, index + visibleBehind + 1).map((task, k) => {
              const i = index + k
              const tilt = tiltOf(i, roll)
              // The card just promoted to the front, while the stack settles.
              const arriving = k === 0 && advancing ? lastExit : null
              // Every place in the stack moves together, once the front card starts to.
              const advanceDelay = lastExit === "skip" ? advanceAfterSkip : doneArrive.move
              // A card coming forward arrives level (only the leaving card tips).
              const target =
                arriving === "skip"
                  ? { ...depth(0, fanned), opacity: [skipArrive.opacity, 1], filter: [look(0.8, 1), look(1, 0)] }
                  : arriving === "done"
                    ? {
                        ...depth(0, fanned),
                        // The sheet behind stays where it is as the old card fades off it.
                        filter: look(1, 0),
                        opacity: 1,
                      }
                    : depth(k, fanned, tilt)
              const transition =
                arriving === "skip"
                  ? {
                      duration: advanceDuration,
                      ease: advanceEase,
                      delay: advanceAfterSkip,
                      opacity: { delay: advanceAfterSkip, duration: skipArrive.firm },
                      filter: { delay: skipFall.slow + 0.03, duration: 0.08, ease: "easeOut" as const },
                    }
                  : arriving === "done"
                    ? {
                        duration: advanceDuration,
                        ease: advanceEase,
                        delay: doneArrive.move,
                        filter: { delay: doneArrive.move, duration: doneArrive.brighten, ease: "easeOut" as const },
                      }
                    : advancing
                      ? { duration: advanceDuration, ease: advanceEase, delay: advanceDelay }
                      : fanned
                        ? fanIn
                        : fanOut
              return (
                <motion.div
                  key={i}
                  custom={lastExit}
                  variants={leave}
                  // A new back sheet fades in where it sits, already tilted.
                  initial={{ ...depth(k + 1, fanned, tilt), opacity: 0 }}
                  animate={target}
                  exit="exit"
                  transition={transition}
                  // Earlier cards in the queue sit above later ones, so a leaving card is
                  // always on top of the one replacing it, from its first frame.
                  style={{ zIndex: cards.length - i, transformOrigin: "50% 30%" }}
                  className={cn("absolute inset-0 overflow-clip rounded-[17px] border bg-toast-card", k === 0 ? "border-white/[0.045] shadow-toast-card" : k === 1 ? "border-white/[0.09]" : k === 2 ? "border-white/[0.06]" : "border-white/[0.02]")}
                >
                  <TaskCard
                    task={task}
                    front={k === 0}
                    live={k === 0 && !busy}
                    contentDelay={arriving === "skip" ? skipFall.slow : arriving === "done" ? doneArrive.contentDelay : 0.03}
                    onSkip={() => {
                      setBusy(true)
                      advance("skip")
                    }}
                    onDoneStart={() => setBusy(true)}
                    onDone={() => advance("done")}
                  />
                </motion.div>
              )
            })}
          </AnimatePresence>
          {!front && (
            <motion.p
              aria-hidden
              className="absolute inset-0 flex items-center justify-center text-[14px] text-toast-body"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.3 }}
            >
              All caught up
            </motion.p>
          )}
        </div>
      </main>
    </MotionConfig>
  )
}
