"use client"

import { AnimatePresence, motion } from "motion/react"

import {
  rollIn,
  rollOut,
  rollShown,
  rollTransition,
} from "@/components/reveal-copy/reveal-copy-motion"

// One character slot. When the character changes (× ↔ digit), the old one drops
// out and the new one drops in, after `delay` so a group rolls left to right.
export function RevealChar({ char, delay }: { char: string; delay: number }) {
  return (
    <span className="relative inline-grid w-[1ch] justify-items-center overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.span
          key={char}
          className="col-start-1 row-start-1"
          initial={rollIn}
          animate={rollShown}
          exit={{ ...rollOut, transition: { ...rollTransition, delay } }}
          transition={{ ...rollTransition, delay }}
        >
          {char}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
