// Sizes and timings for the task-toast stack, in CSS px and seconds. Measured from
// the reference at video px × 0.6 unless marked. Tune here.

export const card = { width: 361, height: 248, radius: 16 }

// Each place back in the stack: smaller (from the top edge), higher, blurrier, dimmer.
export const depth = (d: number) => ({
  y: -8.5 * d,
  scale: 1 - 0.045 * d,
  opacity: d === 0 ? 1 : d === 1 ? 0.62 : d === 2 ? 0.4 : 0,
  filter: `blur(${d === 0 ? 0 : d === 1 ? 2.5 : 4}px)`,
  rotate: 0,
})
export const visibleBehind = 2

// Cards move between places on one spring. The reference settles in ~200–250 ms.
export const swap = { type: "spring", visualDuration: 0.25, bounce: 0 } as const

// Skip: the card gives under the finger while it's held (~11 frames), then drops
// back out of focus on release.
export const pressSink = { y: 10, scale: 1.015, duration: 0.2 }
export const skipExit = { y: 22, scale: 1.02, blur: 8, duration: 0.15 }

// The Done pill: squeezes under the press, then on release greys into an oval and
// collapses into a dark orb (40 ms each), which bursts into the ring.
export const pill = {
  press: { scaleX: 0.9, scaleY: 0.94 },
  oval: 0.04,
  orb: 0.04,
  orbSize: { width: 72, height: 30 },
}

// The ring. Its radius grows as √t (fits the clip within a few px on every frame)
// and reaches the far corner in ~185 ms; it carries on to 1.25× that so the band
// and its inner glow clear the card, fading over the last 100 ms.
export const ring = {
  toCorner: 0.185,
  overshoot: 1.25,
  fadeOut: 0.1,
  // Reveal of the Done state behind the wavefront: it sharpens from a blur.
  doneBlur: 8,
  doneSharpen: 0.24,
  doneDelay: 0.09,
}
export const sqrtEase = (t: number) => Math.sqrt(t)

// Done: the result holds, then the card dims and tips back (~150 ms); the next card
// arrives tilted and dim, and straightens (~250 ms).
export const doneHold = 0.68 // from the ring's start to the exit
export const doneExit = { dim: 0.45, dimDuration: 0.1, tilt: -2, tipDuration: 0.1 }
export const arriveTilt = 2

// The incoming card's Done pill lights last.
export const pillLight = { from: 0.55, delay: 0.08, duration: 0.15 }
