"use client"

import { AnimatePresence, motion, MotionConfig, type Variants } from "motion/react"
import { useState } from "react"

import { cards } from "@/components/task-toast-stack/cards"
import { TaskCard } from "@/components/task-toast-stack/task-card"
import {
  arriveTilt,
  card,
  depth,
  doneExit,
  pressSink,
  skipExit,
  swap,
  visibleBehind,
} from "@/components/task-toast-stack/toast-motion"

type Exit = "skip" | "done"

// How a card leaves: Skip drops it back out of focus; Done dims it, then tips it away.
const leave: Variants = {
  exit: (kind: Exit) =>
    kind === "skip"
      ? {
          y: skipExit.y,
          scale: skipExit.scale,
          opacity: 0,
          filter: `blur(${skipExit.blur}px)`,
          zIndex: 25,
          transition: { duration: skipExit.duration, ease: "easeOut" },
        }
      : {
          opacity: [null, doneExit.dim, 0],
          rotate: [null, 0, doneExit.tilt],
          y: [null, 0, 6],
          zIndex: 40,
          transition: { duration: doneExit.dimDuration + doneExit.tipDuration, times: [0, 0.5, 1], ease: "easeOut" },
        },
}

// A queue of task cards in a depth stack (a1x45h's "toasts with depth"). Only the
// front card is live. Skip is a shrug; Done is a celebration: a soap-film ring
// sweeps the card into its Done state, which holds, then the card steps away.
export function TaskToastStack() {
  const [index, setIndex] = useState(0)
  const [lastExit, setLastExit] = useState<Exit>("skip")
  const [busy, setBusy] = useState(false)
  const [sink, setSink] = useState(false)

  const settleAfter = (s: number) => setTimeout(() => setBusy(false), s * 1000)
  function advance(kind: Exit) {
    setLastExit(kind)
    setSink(false)
    setIndex((i) => i + 1)
    settleAfter(kind === "skip" ? 0.28 : 0.42)
  }

  const front = cards[index]

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-svh items-center justify-center overflow-hidden bg-toast-stage p-4">
        <p className="sr-only" aria-live="polite">
          {front ? `${front.title}. ${front.body.replaceAll("`", "")}` : "All caught up"}
        </p>
        <div className="relative" style={{ width: card.width, height: card.height }}>
          <AnimatePresence custom={lastExit} initial={false}>
            {cards.slice(index, index + visibleBehind + 1).map((task, k) => {
              const i = index + k
              const arriving = k === 0 && lastExit === "done" && index > 0
              const target =
                k === 0 && sink
                  ? { ...depth(0), y: pressSink.y, scale: pressSink.scale }
                  : arriving
                    ? { ...depth(0), rotate: [arriveTilt, 0], opacity: [0.3, 1] }
                    : depth(k)
              const transition =
                k === 0 && sink
                  ? { duration: pressSink.duration, ease: "easeOut" as const }
                  : arriving
                    ? { ...swap, delay: 0.15, rotate: { duration: 0.25, delay: 0.15, ease: "easeOut" as const }, opacity: { duration: 0.25, delay: 0.15 } }
                    : swap
              return (
                <motion.div
                  key={i}
                  custom={lastExit}
                  variants={leave}
                  initial={{ ...depth(k + 1), opacity: 0 }}
                  animate={target}
                  exit="exit"
                  transition={transition}
                  style={{ zIndex: 30 - k * 10, transformOrigin: "50% 0%" }}
                  className="absolute inset-0 overflow-clip rounded-[16px] bg-toast-card shadow-toast-card"
                >
                  <TaskCard
                    task={task}
                    live={k === 0 && !busy}
                    onSkipPress={(down) => k === 0 && !busy && setSink(down)}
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
