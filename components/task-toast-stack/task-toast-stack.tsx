"use client"

import { AnimatePresence, motion, MotionConfig, type Variants } from "motion/react"
import { useState } from "react"

import { cards } from "@/components/task-toast-stack/cards"
import { TaskCard } from "@/components/task-toast-stack/task-card"
import {
  card,
  depth,
  doneArrive,
  doneExit,
  look,
  settle,
  skipArrive,
  skipFall,
  tilts,
  visibleBehind,
} from "@/components/task-toast-stack/toast-motion"

type Exit = "skip" | "done"

const total = skipFall.slow + skipFall.fast
const slowShare = skipFall.slow / total

// How a card leaves. Skip: a fall from the click, slow then fast, tipping a little
// and dissolving on top of the next card. Done: a quiet fade where it stands.
const leave: Variants = {
  exit: (kind: Exit) =>
    kind === "skip"
      ? {
          y: [0, skipFall.slowY, skipFall.y],
          rotate: [0, 0, skipFall.rotate],
          filter: [look(1, 0), look(1, 0.5), look(0.9, skipFall.blur)],
          opacity: [1, 1, 0],
          transition: { duration: total, times: [0, slowShare, 1], ease: ["easeIn", "easeIn"] },
        }
      : {
          opacity: 0,
          scale: doneExit.scale,
          transition: { duration: doneExit.duration, ease: "easeOut" },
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

  function advance(kind: Exit) {
    setLastExit(kind)
    setIndex((i) => i + 1)
    const settled = kind === "skip" ? skipFall.slow + skipArrive.duration * 0.6 : doneArrive.duration + 0.05
    setTimeout(() => setBusy(false), settled * 1000)
  }

  const front = cards[index]

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-svh items-center justify-center overflow-hidden bg-toast-stage p-4 font-['Toast_Sans',ui-sans-serif,system-ui,sans-serif] antialiased">
        <p className="sr-only" aria-live="polite">
          {front ? `${front.title}. ${front.body.replaceAll("`", "")}` : "All caught up"}
        </p>
        <div
          className="relative"
          style={{ width: card.width, height: card.height }}
          onPointerEnter={() => setFanned(true)}
          onPointerLeave={() => setFanned(false)}
        >
          <AnimatePresence custom={lastExit} initial={false}>
            {cards.slice(index, index + visibleBehind + 1).map((task, k) => {
              const i = index + k
              const tilt = tilts[i % tilts.length]
              // The card just promoted to the front, while the stack settles.
              const arriving = k === 0 && busy && index > 0 ? lastExit : null
              const transition =
                arriving === "skip"
                  ? { duration: skipArrive.duration, ease: "easeOut" as const, delay: skipFall.slow }
                  : arriving === "done"
                    ? { duration: doneArrive.duration, ease: "easeOut" as const }
                    : settle
              return (
                <motion.div
                  key={i}
                  custom={lastExit}
                  variants={leave}
                  initial={{ ...depth(k + 1, fanned, tilt), opacity: 0 }}
                  animate={depth(k, fanned, tilt)}
                  exit="exit"
                  transition={transition}
                  // Earlier cards in the queue sit above later ones, so a leaving card is
                  // always on top of the one replacing it, from its first frame.
                  style={{ zIndex: cards.length - i, transformOrigin: "50% 30%" }}
                  className="absolute inset-0 overflow-clip rounded-[17px] border border-white/[0.04] bg-toast-card shadow-toast-card"
                >
                  <TaskCard
                    task={task}
                    front={k === 0}
                    live={k === 0 && !busy}
                    contentDelay={arriving === "skip" ? skipFall.slow + skipArrive.contentDelay : 0.03}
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
