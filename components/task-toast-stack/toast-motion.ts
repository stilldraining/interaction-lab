// Sizes and timings for the task-toast stack, in CSS px and seconds, measured from
// the reference at video px × 0.6 (second study, 2026-12-03). Tune here.

export const card = { width: 362, height: 250, radius: 17 }

// Every card's filter has the same two parts, so Motion can blend between any two.
// The clip dims cards by darkening them, not by fading: nothing shows through.
export const look = (brightness: number, blur: number) => `brightness(${brightness}) blur(${blur}px)`

// The pile behind: three blank sheets, each narrower, darker and softer (round 3,
// edge fits on the clip at rest and under the pointer). Tops, in CSS px from the
// front card's resting top: at rest −12.6, −21.9, −26.1 (the third only a thin
// blurred strip); with the pointer on the card the front lifts 2.4 and the sheets fan
// unevenly to −15.9, −30.9, −46.5 (the back sheet moves most). Widths 0.94, 0.91,
// 0.88; faces 19–20, 19 and 17 grey against the front's 22; blur ~1, 2, 3 video px.
// Cards scale about a point 30% down, which moves a sheet's top down by
// 75 · (1 − scale); `y` below takes that off, so the tops land where measured.
const sheet = [
  { top: 0, hover: -2.4, scale: 1, brightness: 1, blur: 0 },
  { top: -12.6, hover: -15.9, scale: 0.94, brightness: 0.89, blur: 1 },
  { top: -21.9, hover: -30.9, scale: 0.91, brightness: 0.86, blur: 1.8 },
  { top: -26.1, hover: -46.5, scale: 0.88, brightness: 0.77, blur: 2.6 },
]
export const visibleBehind = 3

// Tilt: flat at rest. On every hover each card behind takes a new random tilt of
// 1.2–3.4° either way (never near 0; the same cards differed on three hovers), keeps
// it as it moves forward, and straightens only as it reaches the front. Nothing
// follows the pointer's position.
export const tiltOf = (card: number, roll: number) => {
  const h = (n: number) => {
    const s = Math.sin(card * 12.9898 + roll * 78.233 + n * 37.719) * 43758.5453
    return s - Math.floor(s)
  }
  return (h(1) < 0.5 ? -1 : 1) * (1.2 + 2.2 * h(2))
}

export const depth = (d: number, fanned: boolean, tilt = 0) => {
  const p = sheet[Math.min(d, 3)]
  return {
    y: (fanned ? p.hover : p.top) - 75 * (1 - p.scale),
    scale: p.scale,
    opacity: d <= 3 ? 1 : 0,
    filter: look(p.brightness, p.blur),
    rotate: fanned && d > 0 ? tilt : 0,
  }
}

// The pile moves smoothly, never past its mark, every sheet together. Measured:
// in ~0.24 s on a CSS-ease-like curve; out ~0.19 s, more even; arrivals ~0.23 s on
// a steeper ease-out (37% two frames in, 85% at six).
export const fanIn = { type: "tween", duration: 0.26, ease: [0.25, 0.1, 0.25, 1] } as const
// Leaving, the fan snaps shut: a third closed in one frame, two thirds in three, then
// a soft tail to ~0.28 s (gate 1 of round 3, against the clip's hover-out).
export const fanOut = { type: "tween", duration: 0.28, ease: [0.12, 0.75, 0.25, 1] } as const
export const advanceEase = [0.215, 0.61, 0.355, 1] as const
export const advanceDuration = 0.23
// The whole stack advances ~0.13 s after a Skip's click, and after the Done card's
// fade has begun.
export const advanceAfterSkip = 0.13

// Skip: no press state. From the click the card falls with an ease-in (36 video px
// in ~10 frames, 0.185 s), then drops fast and dissolves (to ~115 px, −1.5°, heavy
// blur) in ~2 frames, staying on top. The next card eases down from its place behind
// into the front over ~14 frames (0.26 s), its content fading in. Measured on three
// Skips at a true 54 fps.
// After the slow start the card keeps falling for ~14 more frames (to ~60 CSS px),
// blurring and fading, BEHIND the new card, whose pills show below it as a ghost.
// The new card comes in see-through (~0.45) and firms up over ~6 frames.
export const skipFall = { slow: 0.185, slowY: 26, tail: 0.25, y: 84, rotate: 2.6, blur: 5, scale: 0.92 }
export const skipArrive = { duration: 0.26, contentDelay: 0.02, contentFade: 0.2, opacity: 0.4, firm: 0.17 }

// The Done pill: on the click it squeezes like goo (141 → 107 video px across over
// ~190 ms, its outline wobbling, its label squashed with it) while the whole card's
// content is pulled toward it (up to ~15 video px). Then a grey beat inside a dotted
// ring of specks (~2 frames), then a dark "black hole" pill inside ~30 specks with
// a faint pink halo, at which the ring is born.
export const squeeze = {
  duration: 0.185,
  scaleX: 0.76,
  scaleY: 0.9,
  pull: 6,
  wobble: 4,
  // The face's corners: a capsule at rest, a full ellipse squeezed (pill 85 × 33).
  capsule: "16.5px / 16.5px",
  ellipse: "42.5px / 16.5px",
} // 9–11 frames; 126 → 103 video px across its middle row
export const greyBeat = 0.018
// Then ~2 frames of a round dark orb in a spray of specks with a faint rainbow halo.
export const orbBeat = 0.012

// The ring's radius follows the clip's law: r ≈ 886 · √t CSS px from the burst
// (r² grows ~40,000 video px² per frame at a true 54 fps, the same on four Dones).
// It reaches the far corner ~0.19 s in, then fades at the corner over ~0.13 s.
export const ring = {
  k: 800,
  fadeAfterCorner: 0.1,
  // The Done state behind the band: blurred near it, sharp further in, the lag
  // closing as the ring finishes.
  blur: 6,
  sharpLag: 110,
  // The text just outside the band is pushed outward and sheared.
  pull: { release: 0.2 },
  // The Done state is a touch dim as the ring clears, and comes up to full over ~0.2 s.
  settleFrom: 0.82,
  settleIn: 0.2,
  // The black hole, a frame before the ring: a dark blob in a spray of specks.
  orb: 50,
}

// Done: the result is fully sharp ~0.40 s after the burst, holds ~0.22 s, then the
// card fades where it stands in ~2 frames (scale 0.993); burst to fade ≈ 0.62 s on two
// Dones at a true 54 fps. The next card comes forward over ~0.19 s, swinging level
// from its own tilt; its Done pill lights ~0.28 s after.
export const doneHold = 0.293 // after the ring clears
// The finished card dims away over ~6 frames; only then does the next card appear,
// dark, and brighten over ~5 frames. Its Done pill lights ~0.24 s later.
// The finished card fades over ~9 frames while the next card, text and all, rises
// from the pile and shows through it (a cross-fade), creeping down into place over
// ~20 frames.
// Its content fades fast from the first frame (~0.78 per frame); the card itself
// stays until the content is nearly gone, then goes as the next card comes forward.
export const doneExit = {
  duration: 0.222,
  scale: 0.993,
  content: [1, 0.63, 0.37, 0.17, 0.07, 0],
  times: [0, 0.167, 0.333, 0.5, 0.75, 1],
  bodyHold: 0.7,
}
// The old card leaves first; the next card first shows ~10 frames into the fade.
export const doneArrive = { duration: 0.3, brighten: 0.22, move: 0.147, contentDelay: 0.183, tilt: 0.7 }
// The new front card's Done pill is grey until the card is live, then lights.
export const pillLight = { from: 0.55, duration: 0.15 }

// Leftover specks drift away from the button, slowing and twinkling, ~0.4 s.
export const specks = { spread: 1.35, drift: 0.6, linger: 0.6 }
