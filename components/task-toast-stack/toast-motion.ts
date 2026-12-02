// Sizes and timings for the task-toast stack, in CSS px and seconds. Measured from
// the reference at video px × 0.6 unless marked. Tune here.

export const card = { width: 361, height: 248, radius: 16 }

// Every card's filter has the same two parts, so Motion can blend between any two.
// The clip dims cards by darkening them, not by fading: nothing shows through.
export const look = (brightness: number, blur: number) => `brightness(${brightness}) blur(${blur}px)`

// Each place back in the stack: smaller (from the top edge), higher, blurrier, dimmer.
export const depth = (d: number) => ({
  y: -8.5 * d,
  scale: 1 - 0.045 * d,
  opacity: d <= 2 ? 1 : 0,
  filter: look(d === 0 ? 1 : d === 1 ? 0.92 : 0.82, d === 0 ? 0 : d === 1 ? 1 : 1.5),
  rotate: 0,
})
export const visibleBehind = 2

// Cards move between places on one spring. The reference settles in ~200–250 ms.
export const swap = { type: "spring", visualDuration: 0.25, bounce: 0 } as const

// Skip: the card gives under the finger while it's held (~11 frames), then drops
// back out of focus on release.
export const pressSink = { y: 21, scale: 1.015, duration: 0.2 } // measured: the top edge drops ~36 video px, easing in and out
export const skipExit = { y: 36, scale: 1.025, blur: 8, duration: 0.15 }

// The Done pill: squeezes under the press, then on release greys into an oval and
// collapses into a dark orb, which bursts into the ring.
export const pill = {
  press: { scaleX: 0.9, scaleY: 0.94 },
  // One frame of the clip each (~18 ms) — the analysis's 40 ms read too slow side by side.
  oval: 0.02,
  orb: 0.045,
  orbSize: { width: 72, height: 30 },
  // How far the specks have sprayed by the time the ring shows, px.
  spray: 40,
}

// The ring. Its radius grows as √t (fits the clip within a few px on every frame)
// and reaches the far corner in ~185 ms; it carries on to 1.35× that so the band
// and its inner glow clear the card (the clip shows it still crossing the far
// corner ~250 ms in), fading over the last 120 ms.
export const ring = {
  toCorner: 0.185,
  overshoot: 1.35,
  fadeOut: 0.12,
  // Reveal of the Done state behind the wavefront: it sharpens from a blur.
  doneBlur: 8,
  doneSharpen: 0.16,
  doneDelay: 0.07,
}

// Done: the result holds, then the card darkens in place (~5 frames) and tips away
// as it fades (~3 frames); the next card appears dark and tilted where it was, and
// brightens and straightens (~5 frames). Counted from the clip at 54 fps.
export const doneHold = 0.62 // from the ring's start to the exit
export const doneExit = { dim: 0.4, dimDuration: 0.1, tilt: -2, tipDuration: 0.06 }
export const doneArrive = { wait: 0.15, duration: 0.2, brightness: 0.35, blur: 2, tilt: 2 }
// After a Skip the next card comes in dim and soft, under the old card as it drops away.
export const skipArrive = { brightness: 0.7, blur: 3, duration: 0.25 }

// The incoming card's Done pill lights last.
export const pillLight = { from: 0.55, delay: 0.08, duration: 0.15 }
