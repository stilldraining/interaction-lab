import type { Transition } from "motion/react"

// Motion for the jelly control. See reference/jelly-control/SPEC.md. Tune here.
//   jelly   - squash and stretch: the pill thins as it stretches, bulges as it lands
//             and wobbles before it settles (springs with more bounce)
//   stretch - the first version: the edges stretch and contract, the height stays put
export const jellyVariants = ["jelly", "stretch"] as const
export type JellyVariant = (typeof jellyVariants)[number]

export type JellyMotion = {
  // The pill's edges move on two springs: the leading edge (direction of travel)
  // is quick, the trailing edge lags, so the pill stretches then contracts.
  lead: Transition
  trail: Transition
  // How strongly the height answers the stretch (0 = not at all). At 0.5, a pill
  // stretched to twice its length is 1/√2 as tall; squeezed shorter, it bulges.
  squash: number
  // Limits on that, as a fraction of the resting height.
  squashRange: [number, number]
}

export const jellyMotion: Record<JellyVariant, JellyMotion> = {
  jelly: {
    lead: { type: "spring", visualDuration: 0.2, bounce: 0.3 },
    trail: { type: "spring", visualDuration: 0.5, bounce: 0.35 },
    squash: 0.75,
    squashRange: [0.62, 1.2],
  },
  stretch: {
    lead: { type: "spring", visualDuration: 0.18, bounce: 0.25 },
    trail: { type: "spring", visualDuration: 0.4, bounce: 0.25 },
    squash: 0,
    squashRange: [1, 1],
  },
}

// The track grows and shrinks between the pill and the bar.
export const jellyTrack: Transition = {
  type: "spring",
  visualDuration: 0.6,
  bounce: 0.15,
}

// Closing happens in two steps. First the content blurs out while the pill stretches
// to fill the whole bar. After this long, the pill and the track gather in together
// onto the play button, on the track spring.
export const jellySwallowMs = 220

// Label and options swap with a blur.
export const jellyHidden = { opacity: 0, filter: "blur(6px)" }
export const jellyShown = { opacity: 1, filter: "blur(0px)" }
export const jellyIn: Transition = {
  duration: 0.3,
  ease: "easeOut",
  delay: 0.2,
}
export const jellyOut: Transition = { duration: 0.15, ease: "easeIn" }

// Small icon swaps (play ↔ close, play ↔ pause).
export const jellyIconHidden = { opacity: 0, scale: 0.6, filter: "blur(3px)" }
export const jellyIconShown = { opacity: 1, scale: 1, filter: "blur(0px)" }
export const jellyIconSwap: Transition = { duration: 0.2, ease: "easeOut" }

export const jellyPress = { scale: 0.96 }
