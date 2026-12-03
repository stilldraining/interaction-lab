// Navedux's tracked pixel butterfly, measured from the clip (1080 × 1080, a true
// 60 fps). Laid out in the clip's own pixels and scaled to fit; the coordinate
// labels read in those pixels, as in the clip. Second study, 2026-12-03.

export const stage = 1080

// The cells sit on a fixed screen grid: columns at x = 7k + 3.5, rows at
// y = 405 + 9.5j (measured from the phase of the cores across the wing). The
// butterfly moves and turns; the grid doesn't, so the wing is re-sampled onto it.
export const grid = { x0: 3.5, dx: 7, y0: 405, dy: 9.5 }

// The body: two columns centred at x ≈ 539 (the antenna tips' midpoint at rest).
export const body = { x: 539, y: 545, top: 500, bottom: 690 }

// The butterfly drifts toward the pointer: with the pointer out at the right the
// body moved ~50 px right (antenna tips, the hindwing boxes and both wings with it),
// ~18 px left with the pointer at the left, and up to ~20 px up or down with its
// height. The wings are held at ~35° to the screen (a shallow V) and turn a little
// with it. A flap turns both wings ~34° further (the wingtip 893 → ~697).
export const pose = {
  rest: (35 * Math.PI) / 180,
  yaw: (6 * Math.PI) / 180, // at most
  yawReach: 320,
  shift: { x: 0.15, maxX: 55, y: 0.06, maxY: 20 },
  follow: 2.2, // per second: it eases after the pointer over ~0.5 s
}

// Flaps come in bursts: four, ~1.2 s apart, then a rest of ~7 s (measured: deepest
// folds at 0.65, 1.8, 3.0, 4.2 s, then none until 11.4 s). Each folds ~0.5 s and
// opens ~0.45 s (the wingtip 893 → 697 over frames 9–39, back by 65). A click on
// the body flaps too.
export const flap = {
  angle: (34 * Math.PI) / 180,
  fold: 0.5,
  open: 0.45,
  burst: 4,
  every: 1.18,
  rest: 6.25, // last fold of a burst to the next burst's first: ~7.2 s
  first: 0.17, // the first fold starts here, deepest at ~0.65 s
  light: 0.5, // how far a fully folded wing lightens toward lavender (brightness 113 → 142)
}

// The 25 tracked points, at rest, in the clip's px (found as 13 px squares on the
// first frame). The labelled ones carry their coordinates, as in the clip.
export const points: [number, number, boolean][] = [
  [866, 359, true], [785, 365, false], [814, 372, false], [876, 378, false],
  [706, 397, false], [734, 398, true], [639, 442, true], [666, 437, false],
  [685, 594, false], [708, 615, true], [762, 626, false], [777, 653, false], [812, 683, true],
  [281, 419, false], [318, 441, false], [307, 478, true], [373, 504, false], [461, 489, false],
  [435, 533, true], [314, 537, false], [517, 516, false],
  [343, 719, true], [437, 708, false], [423, 745, true], [412, 767, false],
]

// Colours, sampled where marked.
export const ink = {
  stage: "#010101",
  grid: "rgba(255,255,255,0.03)",
  // Rendered cores from the body out (sampled along three rows): blue, periwinkle,
  // violet, then pink at the rim.
  wing: ["#3478ff", "#5279f5", "#6e74f2", "#8a6ef6", "#b26de8", "#ec7cff"],
  // Every other column is a little duller (sampled: #3286ff beside #3363b5).
  dullColumn: 0.72,
  bodyCell: "#4a7cff",
  bodyBright: "#d9e6ff",
  // The colour a cell turns as it faces the light (the fold) or the wave crosses it.
  lit: [214, 206, 255],
  // Scan half.
  scan: "#0a5034", // the dim blocks (sampled #005736 at a cell's brightest)
  mint: "#5ef0b0",
  antenna: "#c8c8f0",
  hud: "rgba(200, 200, 214, 0.4)",
  hudText: "#c8c8d0",
  box: "#5ee0c8",
  // The wave: a pink edge and cyan behind it on the scan, a lavender-white band on
  // the rendered half; the scan stays lit teal behind it for a while.
  wavePink: [255, 106, 192],
  waveCyan: [64, 232, 208],
}

export const cells = {
  core: { w: 2, h: 7 }, // the bright core, measured
  block: { w: 7, h: 7.5, alpha: 0.2 }, // the dim block round it, touching its neighbours along the row (blue ~45 against ~200)
  scan: { w: 6.5, h: 6 }, // soft green blocks, nearly touching along the row
  flicker: { share: 0.05, life: [0.18, 0.6] as [number, number] },
  pings: { every: 0.35, life: 0.45, radius: 2 }, // small rings of lit cells, in cells
}

// The wave: its pink edge starts ~28 px out and grows at a steady ~410 px/s (the
// median radius of its pink cells, frame by frame on the first click: 42 px one
// frame in, 83 at 7, 121 at 13, 162 at 19, 198 at 25). It lights the whole wing's
// outline, not only the cells the scan shows.
export const wave = { r0: 28, speed: 410, life: 1.5, fade: 0.5, pink: 10, cyan: 28, gap: 50, band: 50 }

// The HUD box sits on the pointer (it's under the cursor's tip in every frame).
export const hud = { box: { w: 52, h: 37 }, tick: 8, follow: 40 }
