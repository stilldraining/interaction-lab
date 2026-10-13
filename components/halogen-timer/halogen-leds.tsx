"use client"

import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

import {
  halogen,
  keyframesFor,
  leds,
  litAt,
} from "@/components/halogen-timer/halogen-timer-motion"

// Grid placement as literal classes, so Tailwind sees them.
const rowStart = [
  "row-start-1",
  "row-start-2",
  "row-start-3",
  "row-start-4",
  "row-start-5",
]
const colStart = [
  "col-start-1",
  "col-start-2",
  "col-start-3",
  "col-start-4",
  "col-start-5",
]

// The LED matrix. Each LED is a dim dot with a lit layer on top whose opacity
// loops on the shared cycle, rotated to that LED's moment in the sweep. Paused,
// every lit layer cools down to dim.
export function HalogenLeds({ running }: { running: boolean }) {
  const reduced = useReducedMotion()

  return (
    <span
      aria-hidden
      className="grid shrink-0 grid-cols-[repeat(5,5.5px)] grid-rows-[repeat(5,5.5px)] gap-[2.5px]"
    >
      {leds.map(({ row, col }) => {
        const litNow = litAt(row, col, 0)
        const frames = keyframesFor(row, col)
        return (
          <span
            key={`${row}-${col}`}
            className={cn(
              "relative rounded-full bg-halogen-unlit",
              rowStart[row],
              colStart[col]
            )}
          >
            <motion.span
              className="absolute inset-0 rounded-full bg-halogen-lit"
              initial={{ opacity: frames.opacity[0] }}
              animate={
                reduced
                  ? { opacity: litNow ? 1 : 0 }
                  : running
                    ? { opacity: frames.opacity }
                    : { opacity: 0 }
              }
              transition={
                running && !reduced
                  ? {
                      duration: halogen.period,
                      times: frames.times,
                      ease: "linear",
                      repeat: Infinity,
                    }
                  : halogen.coolDown
              }
            />
          </span>
        )
      })}
    </span>
  )
}
