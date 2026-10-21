import type { Transition } from "motion/react"

// Motion for the action split. See reference/action-split/SPEC.md. Tune here.

// Each slot's width (and the middle slot's gap) springs to fit its content.
export const splitWidth: Transition = {
  type: "spring",
  visualDuration: 0.38,
  bounce: 0.25,
}

// Content swaps through a blur. Left-anchored, so a pill shrinking to a circle
// clips its label away while the icon circle stays where it is.
export const splitHidden = { opacity: 0, filter: "blur(4px)" }
export const splitShown = { opacity: 1, filter: "blur(0px)" }
export const splitIn: Transition = {
  duration: 0.25,
  ease: "easeOut",
  delay: 0.08,
}
export const splitOut: Transition = { duration: 0.15, ease: "easeIn" }

export const splitPress = { scale: 0.96 }
export const splitPressSpring: Transition = {
  type: "spring",
  visualDuration: 0.15,
  bounce: 0.2,
}

// The goo: shapes closer than about 5px melt together (the row's 6px gap keeps
// pills at rest apart). Blur radius (px) and the alpha threshold (slope, offset)
// that sharpens the blur back to an edge; a wider blur stretches longer necks.
export const splitGoo = { blur: 4, slope: 18, offset: -9 }

// A shape closing to nothing fades as it goes. Its width spring creeps the last
// pixel or two, and the goo would melt even that sliver into a bump on its
// neighbour; fading drops it under the threshold so it vanishes cleanly.
// The middle pill grows out from under the pill it belongs to (Scan QR out of
// Request, Contact out of Pay): it starts shifted this far under that pill and
// slides out, pulling away through a stretched neck. A transform, so its
// neighbours don't move; constants, so re-renders can't restart them.
const emergeRight = [20, 0]
const emergeLeft = [-20, 0]
export type SplitEmerge = "left" | "right"

// A slot's margin and offset, shared by the button and its goo shape so they stay locked.
export function slotMotion(empty: boolean, emerge?: SplitEmerge) {
  return {
    marginLeft: empty ? -splitGap : 0,
    x: empty || !emerge ? 0 : emerge === "right" ? emergeRight : emergeLeft,
  }
}

export const splitGooFade = {
  out: { duration: 0.28, ease: "easeIn" } satisfies Transition as Transition,
  in: { duration: 0.12, ease: "easeOut" } satisfies Transition as Transition,
}

// The row's gap, px (gap-1.5). The empty middle slot pulls one gap back in.
export const splitGap = 6
