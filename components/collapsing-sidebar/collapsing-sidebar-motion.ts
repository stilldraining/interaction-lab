import type { Transition } from "motion/react"

// Motion for the collapsing sidebar. See reference/collapsing-sidebar/SPEC.md. Tune here.

// Card width, px.
export const sidebarWidth = { expanded: 275, collapsed: 70 }

// Collapsing: labels go first, then the card eases in with no overshoot.
export const sidebarCollapse: Transition = {
  duration: 0.48,
  ease: [0.25, 0.8, 0.3, 1],
  delay: 0.2,
}

// Expanding: the card overshoots about 10% and settles (easeOutBack, measured).
export const sidebarExpand: Transition = {
  duration: 0.53,
  ease: [0.34, 1.56, 0.64, 1],
}

// Labels, the name and the badge.
export const labelHidden = { opacity: 0, filter: "blur(4px)" }
export const labelShown = { opacity: 1, filter: "blur(0px)" }
export const labelOut: Transition = { duration: 0.15, ease: "easeIn" }
// Fading in top to bottom while the card opens. `order` is 0 for the name.
export const labelIn = (order: number): Transition => ({
  duration: 0.22,
  ease: "easeOut",
  delay: 0.08 + order * 0.045,
})

// The Inbox dot on the collapsed rail lands with the card.
export const dotIn: Transition = {
  type: "spring",
  visualDuration: 0.25,
  bounce: 0.3,
  delay: 0.55,
}
export const dotOut: Transition = { duration: 0.1 }

// The selected row's highlight sliding to a new row (not measured: a guess).
export const highlightSpring: Transition = {
  type: "spring",
  visualDuration: 0.3,
  bounce: 0.15,
}
