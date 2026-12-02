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
  pressSink,
  skipArrive,
  skipExit,
  swap,
  visibleBehind,
} from "@/components/task-toast-stack/toast-motion"

type Exit = "skip" | "done"

const dark = look(doneArrive.brightness, doneArrive.blur)

// How a card leaves: Skip drops it back out of focus; Done dims it, then tips it away.
const leave: Variants = {
  exit: (kind: Exit) =>
    kind === "skip"
      ? {
          y: skipExit.y,
          scale: skipExit.scale,
          opacity: 0,
          filter: look(1, skipExit.blur),
          transition: { duration: skipExit.duration, ease: "easeOut" },
        }
      : {
          filter: [null, look(doneExit.dim, 0), look(doneExit.dim, 0)],
          opacity: [null, 1, 0],
          rotate: [null, 0, doneExit.tilt],
          y: [null, 0, 6],
          transition: {
            duration: doneExit.dimDuration + doneExit.tipDuration,
            times: [0, doneExit.dimDuration / (doneExit.dimDuration + doneExit.tipDuration), 1],
            ease: "easeOut",
          },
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
      <main className="flex min-h-svh items-center justify-center overflow-hidden bg-toast-stage p-4 font-['Toast_Sans',ui-sans-serif,system-ui,sans-serif] antialiased">
        <p className="sr-only" aria-live="polite">
          {front ? `${front.title}. ${front.body.replaceAll("`", "")}` : "All caught up"}
        </p>
        <div className="relative" style={{ width: card.width, height: card.height }}>
          <AnimatePresence custom={lastExit} initial={false}>
            {cards.slice(index, index + visibleBehind + 1).map((task, k) => {
              const i = index + k
              // The card just promoted to the front, while the stack settles.
              const arriving = k === 0 && busy && index > 0 ? lastExit : null
              const target =
                k === 0 && sink
                  ? { ...depth(0), y: pressSink.y, scale: pressSink.scale }
                  : arriving === "done"
                    ? {
                        ...depth(0),
                        // Dark from the first frame (it's hidden under the leaving card), then
                        // it brightens and straightens once that card has gone.
                        rotate: [doneArrive.tilt, doneArrive.tilt, 0],
                        filter: [dark, dark, look(1, 0)],
                      }
                    : arriving === "skip"
                      ? { ...depth(0), filter: [look(skipArrive.brightness, skipArrive.blur), look(1, 0)] }
                      : depth(k)
              const soft = { duration: skipArrive.duration, ease: "easeOut" as const }
              const held = {
                duration: doneArrive.wait + doneArrive.duration,
                times: [0, doneArrive.wait / (doneArrive.wait + doneArrive.duration), 1],
                ease: "easeOut" as const,
              }
              const transition =
                k === 0 && sink
                  ? { duration: pressSink.duration, ease: "easeInOut" as const }
                  : arriving === "done"
                    ? { ...swap, delay: doneArrive.wait, rotate: held, filter: held }
                    : arriving === "skip"
                      ? { ...swap, filter: soft }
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
                  // Earlier cards in the queue sit above later ones, so a leaving card is
                  // always on top of the one replacing it, from its first frame.
                  style={{ zIndex: cards.length - i, transformOrigin: "50% 0%" }}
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
