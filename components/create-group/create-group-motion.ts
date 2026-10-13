import type { Transition } from "motion/react"

// Motion for the create-group flow. Timings come from the reference video; see
// reference/create-group/SPEC.md. Tune the numbers here.

// The white shell springs to each step's size with a small overshoot.
export const groupShellSpring: Transition = {
  type: "spring",
  visualDuration: 0.5,
  bounce: 0.22,
}

// Height trails width a little, so the card widens before it grows tall.
export const groupShellHeightSpring: Transition = {
  type: "spring",
  visualDuration: 0.6,
  bounce: 0.2,
}

// Whole views (button, card, done) blur out and in as the shell changes shape.
export const groupViewHidden = { opacity: 0, filter: "blur(6px)", scale: 0.92 }
export const groupViewShown = { opacity: 1, filter: "blur(0px)", scale: 1 }
export const groupViewIn: Transition = { duration: 0.3, ease: "easeOut" }
export const groupViewOut: Transition = { duration: 0.15, ease: "easeIn" }

// Card bodies (people list, name form) swap with a blur; rows arrive top to bottom.
export const groupBodyHidden = { opacity: 0, filter: "blur(6px)" }
export const groupBodyShown = { opacity: 1, filter: "blur(0px)" }
// The incoming body waits for the card to settle to its new size first.
export const groupBodyIn: Transition = {
  duration: 0.25,
  ease: "easeOut",
  delay: 0.15,
}
export const groupBodyOut: Transition = { duration: 0.15, ease: "easeIn" }
export const groupRowHidden = { opacity: 0, filter: "blur(4px)", y: 4 }
export const groupRowShown = { opacity: 1, filter: "blur(0px)", y: 0 }
export const groupRowDelay = 0.22 // before the first row: the card grows empty first
export const groupRowStagger = 0.05 // between rows
// On opening, the close button and footer arrive after the header chip.
export const groupCloseDelay = 0.15
export const groupFooterDelay = 0.42

// Small swaps: titles, button labels, the Next count.
export const groupSwapHidden = { opacity: 0, filter: "blur(4px)", y: 4 }
export const groupSwapShown = { opacity: 1, filter: "blur(0px)", y: 0 }
export const groupSwapTransition: Transition = {
  duration: 0.2,
  ease: "easeOut",
}

// Choosing a person: a copy of their avatar flies up into the header stack.
export const groupFlySpring: Transition = {
  type: "spring",
  visualDuration: 0.38,
  bounce: 0.15,
}
// Stack avatars shuffle and the hover highlight slides on this spring.
export const groupSlideSpring: Transition = {
  type: "spring",
  visualDuration: 0.28,
  bounce: 0.15,
}

// Footer: Back grows in and folds away; the main button takes the rest.
export const groupBackWidth = 88
export const groupFooterSpring: Transition = {
  type: "spring",
  visualDuration: 0.35,
  bounce: 0.1,
}

// The swatch ring moves to the chosen colour.
export const groupRingSpring: Transition = {
  type: "spring",
  visualDuration: 0.3,
  bounce: 0.2,
}

// The finish: the card shrinks round the green chip, and the chip settles into the
// final pill, on one shared spring with almost no bounce so they move as one.
export const groupFinishSpring: Transition = {
  type: "spring",
  visualDuration: 0.55,
  bounce: 0.05,
}

// Creating holds for this long before Done.
export const groupCreatingMs = 1200

// The sheen that sweeps across the Done chip once it lands.
export const groupSheen: Transition = {
  duration: 0.9,
  delay: 0.35,
  ease: "easeInOut",
}

export const groupPress = { scale: 0.97 }
