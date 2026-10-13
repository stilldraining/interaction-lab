import type { TargetAndTransition, Transition } from "motion/react"

// Motion for the code input. Timings come from the reference video; see
// reference/code-input/SPEC.md. Tune the numbers here.

// The white shell springs to each state's width, overshooting a little before it settles.
export const codeShellSpring: Transition = {
  type: "spring",
  visualDuration: 0.45,
  bounce: 0.3,
}

// Between states the shell first squeezes to an empty capsule, quickly and without
// bounce, and holds it for this long before opening to the next state.
export const codeShellShrink: Transition = {
  type: "spring",
  visualDuration: 0.18,
  bounce: 0,
}
export const codeGapMs = 160
export const codeGapWidth = 60 // px, inner width of the empty capsule

// Content swaps blur out quickly and blur in a little slower.
// Incoming content starts small so it grows with the shell rather than being clipped by it.
export const codeContentHidden = { opacity: 0, filter: "blur(6px)", scale: 0.6 }
export const codeContentShown = { opacity: 1, filter: "blur(0px)", scale: 1 }
export const codeContentIn: Transition = { duration: 0.3, ease: "easeOut" }
export const codeContentOut: Transition = { duration: 0.15, ease: "easeIn" }
// Outgoing content squeezes in towards the centre as it blurs away.
export const codeContentGone = { opacity: 0, filter: "blur(6px)", scale: 0.6 }

// Error: hold the red code, then drop the digits right to left.
export const codeErrorHoldMs = 600
export const codeDropEveryMs = 100
export const codeDropMs = 240 // how long each digit takes to fall away

// Typing: the digit rises in, and the outline slides to the next slot.
export const codeDigitHidden = { opacity: 0, y: 6, filter: "blur(4px)" }
export const codeDigitShown = { opacity: 1, y: 0, filter: "blur(0px)" }
export const codeDigitDropped: TargetAndTransition = {
  opacity: 0,
  y: 10,
  filter: "blur(4px)",
  transition: { duration: codeDropMs / 1000, ease: "easeIn" },
}
export const codeDigitTransition: Transition = {
  duration: 0.18,
  ease: "easeOut",
}
export const codeOutlineSpring: Transition = {
  type: "spring",
  visualDuration: 0.22,
  bounce: 0.15,
}

// Verifying → verified: icon and label suffix swap with a blur.
export const codeSwapHidden = { opacity: 0, filter: "blur(4px)", scale: 0.9 }
export const codeSwapShown = { opacity: 1, filter: "blur(0px)", scale: 1 }
export const codeSwapTransition: Transition = { duration: 0.2, ease: "easeOut" }

export const codeVerifyMs = 1000
export const codePress = { scale: 0.97 }
