// Sizes and timings for the task-toast stack, in CSS px and seconds, measured from
// the reference at video px × 0.6 (second study, 2026-12-03). Tune here.

export const card = { width: 362, height: 250, radius: 17 }

// Every card's filter has the same two parts, so Motion can blend between any two.
// The clip dims cards by darkening them, not by fading: nothing shows through.
export const look = (brightness: number, blur: number) => `brightness(${brightness}) blur(${blur}px)`

// The pile behind: blank sheets, each higher, narrower and darker (measured: tops
// 21 and 43 video px above the front, 18 and 36 px narrower per side, fills #141316
// and #131215, the third blurred). A fourth hides behind the third until the pile fans.
const rest = [
  { y: 0, scale: 1, brightness: 1, blur: 0 },
  { y: -12.6, scale: 0.94, brightness: 0.9, blur: 0.8 },
  { y: -25.8, scale: 0.88, brightness: 0.8, blur: 2 },
  { y: -25.8, scale: 0.88, brightness: 0.72, blur: 3 },
]
// With the pointer on the card the pile fans: the front lifts ~4 video px, the sheets
// behind rise and take their own tilt, and the fourth shows (measured at 7.2–10.2 s).
// Measured with the pointer on the card (gate 8): tops 24, 50 and 79 video px above
// the front, fills 20, 19 and 18 against the card's 22, each tipped right side up,
// more the further back (−1.1°, −1.7°, −2.6°).
const fan = [
  { y: 1.2, scale: 1, brightness: 1, blur: 0, rotate: 0 },
  { y: -17.7, scale: 0.94, brightness: 0.91, blur: 1, rotate: -1.1 },
  { y: -37.8, scale: 0.88, brightness: 0.87, blur: 2.2, rotate: -1.7 },
  { y: -59, scale: 0.83, brightness: 0.82, blur: 3.4, rotate: -2.6 },
]
export const visibleBehind = 3

// Each card owns a tilt, which it shows only while fanned behind the front, and
// swings out of as it comes forward (measured: −2.4°, −1.8°, +1.6°; the incoming
// card +2.2° → 0).
export const tilts = [1.2, -1.1, -0.9, 0.8, -0.7, 1.0, -1.3, 0.7]

export const depth = (d: number, fanned: boolean) => {
  const p = (fanned ? fan : rest)[Math.min(d, 3)]
  return {
    y: p.y,
    scale: p.scale,
    opacity: d <= 3 ? 1 : 0,
    filter: look(p.brightness, p.blur),
    rotate: fanned ? fan[Math.min(d, 3)].rotate : 0,
  }
}

// The pile settles smoothly, with no bounce anywhere.
export const settle = { type: "tween", duration: 0.18, ease: [0.25, 0.1, 0.25, 1] } as const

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
