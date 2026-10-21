import type { Transition } from "motion/react"

// Motion for the segmented nav. See reference/segmented-nav/SPEC.md. Tune here.

// Every size change: items, the hovered pill, the track's height.
export const segSpring: Transition = {
  type: "spring",
  visualDuration: 0.25,
  bounce: 0.15,
}

// How each item looks by its distance from the hovered one (0 = hovered).
// Width and height in px, corner radius in px, and Tailwind colour classes (the
// hover class keeps the button's own hover fill from showing through).
export const segShape = {
  hovered: { height: 36, radius: 12, tone: "bg-seg-pill hover:bg-seg-pill" },
  next: {
    width: 9,
    height: 28,
    radius: 4.5,
    tone: "bg-seg-next hover:bg-seg-next",
  },
  near: {
    width: 7.5,
    height: 24,
    radius: 3.75,
    tone: "bg-seg-near hover:bg-seg-near",
  },
  rest: {
    width: 5,
    height: 19,
    radius: 2.5,
    tone: "bg-seg-tick hover:bg-seg-tick",
  },
}

// A selected link's tick at rest.
export const segSelectedTone = "bg-seg-selected hover:bg-seg-selected"

// How far past its edge (px) the hovered pill keeps the hover.
export const segStick = 8

// Track layout, px: side padding (+1px edge) and the gap between items.
export const segPad = 25
export const segGap = 21

// An item's shape for its distance from the hovered one (null: nothing hovered).
// The hovered pill is its label plus 24px.
export function segShapeFor(distance: number | null, labelWidth = 46) {
  if (distance === 0) return { ...segShape.hovered, width: labelWidth + 24 }
  if (distance === 1) return segShape.next
  if (distance === 2) return segShape.near
  return segShape.rest
}

// The track stays centred while the hovered item grows, which would slide that
// item out from under the pointer. This is how far to shift the track so the
// hovered item stays centred where it sits at rest, as on a dock.
export function segOffset(
  hovered: number | null,
  labelWidths: number[],
  count: number
) {
  if (hovered === null) return 0
  const centre = (h: number | null) => {
    const widths = Array.from(
      { length: count },
      (_, i) =>
        segShapeFor(h === null ? null : Math.abs(i - h), labelWidths[i]).width
    )
    const total =
      2 * segPad + widths.reduce((a, b) => a + b, 0) + (count - 1) * segGap
    const before = widths.slice(0, hovered).reduce((a, b) => a + b + segGap, 0)
    return segPad + before + widths[hovered] / 2 - total / 2
  }
  return centre(null) - centre(hovered)
}

// The track's height at rest and while hovered.
export const segTrackHeight = { rest: 58, hover: 64 }

// The hovered pill's label waits for it to grow, so quick sweeps show only the
// half-formed pill.
export const segLabelHidden = { opacity: 0, filter: "blur(4px)" }
export const segLabelShown = { opacity: 1, filter: "blur(0px)" }
export const segLabelIn: Transition = {
  duration: 0.2,
  ease: "easeOut",
  delay: 0.12,
}
export const segLabelOut: Transition = { duration: 0.08, ease: "easeIn" }
