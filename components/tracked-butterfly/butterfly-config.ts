// Navedux's tracked pixel butterfly, measured from the clip (1080 × 1080, a true
// 60 fps). Laid out in the clip's own pixels and scaled to fit; the coordinate
// labels read in those pixels, as in the clip. Round 2, 2026-12-03: every value
// here is measured on the clip's frames unless it says "estimated".

export const stage = 1080
const f = (frames: number) => frames / 60 // the clip's frames, in seconds

// The cells sit on a fixed screen grid: columns at x = 7k + 3.5, rows at
// y = 406.4 + 9.45j (fitted over the whole wing on two frames). The butterfly
// moves and folds; the grid doesn't, so the wing is re-sampled onto it each frame.
// wing-mask.ts must be generated on the same grid (npm run butterfly:mask).
export const grid = { x0: 3.5, dx: 7, y0: 406.4, dy: 9.45 }

// The body: two bright columns at x 535.5 and 542.5 (k = 76, 77) and a dimmer
// column either side, from y ≈ 501 to 680. The HUD locks onto (541, 545).
export const body = { x: 539, y: 545, top: 501, bottom: 690, lock: { x: 541, y: 545 } }

// The butterfly drifts toward the pointer by ~0.13 × its offset from the body,
// lagging with a time constant of ~22 frames, and glides back the same way (a
// half-life of ~15 frames) when the pointer leaves. It doesn't turn.
export const drift = { gain: 0.13, lag: f(22) } // fitted to the wings' midpoint over the clip (~10 px RMS; reviewers saw it short at 0.12)

// The flap: the right wing's width past the body on the first flap, every few
// frames from its start, against its width at rest (353 px): 347, 340, 312, 277,
// 228, 200, 172, 159, 179, 208, 250, 298, 333, 354, 360. The fold lifts the wing
// (the forewing tip ~28 px, the bottom ~19 px) and lightens it toward
// lavender-white; the dark navy cells by the body light blue.
export const flap = {
  width: [
    [0, 1], [2, 0.975], [6, 0.89], [10, 0.79], [14, 0.655], [18, 0.57], [22, 0.49], [26, 0.45],
    [30, 0.51], [34, 0.59], [38, 0.71], [42, 0.85], [46, 0.945], [50, 1.005], [52, 1.02], [58, 1],
  ] as [number, number][],
  every: 1.15,
  // The gaps between flap starts vary: 72, 69 and 62 frames (f12, 84, 153, 215); the
  // next would come after the first click (f284), so the clicks hold it off.
  gaps: [72 / 60, 74 / 60, 74 / 60, 74 / 60], // deepest folds f39, 109, 181, 253
  first: f(12),
  afterWave: 1.5, // none while a wave runs, and for ~76 frames after its front leaves the wing (flap 5 deepest at f685)
  lift: 18,
  light: 0.5,
  lightLag: f(5), // the glow peaks ~5 frames after the deepest fold // how far a fully folded forewing mixes toward `ink.lit`, cell by cell from half that to all of it (the hindwing a fifth as far)
  hindwing: 0.82, // how far the hindwings narrow against the forewings
  boxSqueeze: 0.85,
  // When the pointer leaves, a shallow flap (the wingtip in ~77 px) over ~36 frames.
  twitch: { depth: 0.4, speed: 52 / 36 }, // the hindwing boxes narrow a little less than the wings (53% at full fold)
}

// The whole butterfly bobs ±5 px with the flaps: lowest ~8 frames after a flap
// starts, highest ~15 frames after full fold.
export const bob = { amp: 5, low: f(8), period: f(68), hold: f(76), settle: 0.5 }

// The 25 tracked points at rest, in the clip's px (14 px squares on the first
// frame). The 9 labelled ones carry their own screen coordinates.
export const points: [number, number, boolean][] = [
  [866, 359, true], [785, 365, false], [814, 372, false], [876, 378, false],
  [706, 397, false], [734, 398, true], [639, 442, true], [666, 437, false],
  [685, 594, false], [708, 615, true], [762, 626, false], [777, 653, false], [812, 683, true],
  [281, 419, false], [318, 441, false], [307, 478, true], [373, 504, false], [461, 489, false],
  [435, 533, true], [314, 537, false], [375, 628, false],
  [343, 719, true], [437, 708, false], [423, 745, true], [412, 767, false],
]

// The hindwing boxes at rest: 1 px rectangles round each hindwing, with a label
// tab on the top edge (left + 1, 26 px above, 20 tall). They move and narrow with
// their wing.
export const regions = [
  { label: "HINDWING L", x0: 291, x1: 500, y0: 608, y1: 789 },
  { label: "HINDWING R", x0: 581, x1: 790, y0: 608, y1: 789 },
]

// Colours, sampled from the clip. The rendered cells' own colours come from the
// clip's rest frame, cell by cell (wing-mask.ts).
export const ink = {
  stage: "#010101",
  grid: "#0d0d0d", // 1 px every 96 px
  lit: [188, 186, 255], // a folded wing turns pale periwinkle, keeping its blue // a fully folded wing turns pale lavender-white (#cac9f5 / #dcc5f6)
  navyLit: [92, 105, 208], // the navy cells by the body in the fold (#5c69d0)
  scan: [24, 52, 41], // a scan cell at its brightest (#1a382c averaged over 390 cells, lifted to the clip's mean green)
  sparkle: [[76, 160, 136], [86, 172, 140], [100, 186, 158], [110, 190, 166]],
  antenna: "#c5c5e1",
  line: "rgba(226, 226, 236, 0.3)",
  lineFar: "rgba(226, 226, 236, 0.18)", // the tracking lines, peak #646464–#737373
  point: "#b0b0c6", // the tracked points' squares
  rect: "#363636", // the hindwing rectangles
  tab: "#55555c", // the label tabs' borders
  corner: "#3a3a3e", // the corner label's border
  box: "#6ae4c0", // the hub box
  tick: "#78a297",
  text: { lock: "#ceceda", coords: "#b5b3bd", region: "#a9a7bb", corner: "#83818b" },
}

// Cells, from their averaged profile on the rest frame: a 2 × 7 core at full
// colour inside a dim block that fills the 7 px column (~0.3 of the core), with a
// soft glow. The scan's cells are softer and dimmer, 5 px wide.
export const cells = {
  core: { w: 2, h: 7 },
  block: { w: 7, h: 7, alpha: 0.33 },
  hot: 0.3,
  hotRendered: 0.45, // on the rendered half a lit cell blooms into its whole block, pink rather than white // a cell lit by a wave or ping glows as a whole block, so it reads hot
  colour: 0.9, // the sampled colours are the cores' brighter half; this brings the peaks to the clip's
  scan: { w: 5, h: 8, alpha: 0.5 },
  glow: { blur: 2, alpha: 0.15 },
  // Sparkles: random scan cells switch hard to mint for 4–8 frames, sometimes 2–3
  // along a row; others switch off for a while.
  sparkle: { share: 0.045, off: 0.03, frames: [4, 8] as [number, number] },
}

// The click wave: a filled disc on the press frame (pink-white, a cyan rim at
// r ≈ 50), then a ring whose front grows ~6.5 px a frame (W1: r ≈ 160 at +16
// frames, 340 at +46, 470 at +66). Across the ring, from its front inward (px):
// a cyan front, a pink-white core, a violet (scan: teal) back, then a dark wake
// (scan cells off, rendered cells at ~65%) that recovers. Only cells inside the
// butterfly's outline light.
export const wave = {
  r0: 60, // the press frame shows a pink disc ~55 px in radius inside a cyan rim
  speed: 370,
  accel: 20, // px/s² // W1's front: ~350 px at +46 frames, ~470 at +66
  recover: 176, // the furthest any band reaches behind the front
  fadeRendered: 1.2, // the band on the rendered half softens as it goes (to half by ~1.2 s)
  // Each half's band, from the front inward (px): where each colour ends, then the
  // dark wake (cells at `dim`) and where they're back to full.
  flash: [246, 172, 230], // the first ~0.3 s of a wave are pink-white
  rendered: { front: 12, core: 44, back: 64, wake: 100, recover: 140, dim: 0.85, strength: 1,
    colours: { front: [236, 206, 252], core: [246, 166, 232], pink: [236, 120, 214], white: [255, 236, 252], late: [200, 162, 240], back: [156, 115, 236], inner: [120, 236, 214] } },
  scan: { front: 20, core: 62, back: 125, wake: 104, recover: 150, dim: 0.05, strength: 1,
    colours: { front: [96, 244, 240], core: [250, 120, 206], late: [112, 244, 228], back: [27, 184, 180] } },
}

// Pings: one tracked point at a time lights up, 1–3 at once, each ~27 frames.
// Its box turns teal and grows to ~25 px and the cells in it light (pink-white and
// cyan on the rendered half) for ~12 frames, then both fade back by frame 27; a rounded-square ring of cells grows from
// ~15 to ~45 px across (frames 3–14) and dims to dark teal by frame 27.
export const ping = {
  life: f(27),
  max: 3,
  gap: [0.12, 0.55] as [number, number],
  box: 25,
  ring: [15, 45] as [number, number],
  cyan: [80, 236, 236],
  teal: [20, 120, 112],
  pink: [252, 206, 242],
  pinkDim: [120, 60, 120],
  // Running on the clip's first frame: (375, 628) 14 frames in, (812, 683) 2 in.
  start: [[20, f(14)], [12, f(2)]] as [number, number][],
}

// The HUD: a 53 × 35.5 box centred on the pointer with no easing (on the body,
// reading LOCK, only when there's no pointer), 7 px ticks out of its sides, and a
// label tab at +34.5 / −32.5 from its centre with an opaque black fill.
export const hud = { lineRun: 1.3, box: { w: 53, h: 35.5 }, tick: 7, tab: { dx: 34.5, dy: -32.5, h: 20 } }
