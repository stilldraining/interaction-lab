import type { Transition } from "motion/react"

// Motion for reveal-to-copy. See reference/reveal-copy/SPEC.md. Tune here.

// Each hidden digit rolls like a slot machine: the old character drops out, the new
// one drops in from above. Staggered left to right.
export const rollOut = { y: 8, opacity: 0, filter: "blur(2px)" }
export const rollIn = { y: -8, opacity: 0, filter: "blur(2px)" }
export const rollShown = { y: 0, opacity: 1, filter: "blur(0px)" }
export const rollTransition: Transition = {
  duration: 0.22,
  ease: [0.2, 0.7, 0.3, 1],
}
export const rollStagger = 0.04

// After revealing, a soft dim band sweeps across the number once.
export const sweepTransition: Transition = {
  duration: 0.9,
  ease: "easeInOut",
  delay: 0.3,
}

// The button's icon swaps through a scale and blur.
export const iconHidden = { opacity: 0, scale: 0.6, filter: "blur(2px)" }
export const iconShown = { opacity: 1, scale: 1, filter: "blur(0px)" }
export const iconSwap: Transition = { duration: 0.2, ease: "easeOut" }

// How long the number stays revealed (the ring drains over this), and how long
// "copied" shows before it masks again.
export const revealMs = 4000
export const copiedMs = 1100
