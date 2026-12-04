// Navedux's tracked pixel butterfly, measured from the clip (1080 × 1080, a true
// 60 fps). Laid out in the clip's own pixels and scaled to fit; the coordinate
// labels read in those pixels, as in the clip. Round 2, 2026-12-03: every value
// here is measured on the clip's frames unless it says "estimated".
// Colours (2026-12-04): the frames used until round 3 were decoded as BT.601, a
// browser decodes the clip as BT.709. Every colour value below has been converted to
// the browser's decode; hex values quoted in the comments are the old frames' readings.

export const stage = 1080
const f = (frames: number) => frames / 60 // the clip's frames, in seconds

// The cells sit on a fixed screen grid: columns at x = 7k + 3.5, rows at
// y = 351.41 + 9.3986i (round 3: all 51 row centres fitted on two frames, ±0.4 px;
// round 2's 9.45 drifted 1.5 px out of phase across the wing). The butterfly moves
// and folds; the grid doesn't. Each frame every screen cell samples the wing's
// colours smoothly (bilinear) at the point of the wing it now shows, so the colours
// glide as the butterfly moves, as in the clip. wing-cells.ts holds the colours and
// the cell's shape (tools/tracked-butterfly/cells.mjs).
export const grid = { x0: 3.5, dx: 7, y0: 351.41, dy: 9.3986 }

// The body: two bright columns at x 535.5 and 542.5 (k = 76, 77) and a dimmer
// column either side, from y ≈ 501 to 680. The HUD locks onto (541, 545).
export const body = { x: 539, y: 545, top: 501, bottom: 690, lock: { x: 541, y: 545 } }

// The butterfly drifts toward the pointer, lagging with a time constant of ~22 frames,
// and glides back the same way (a half-life of ~15 frames) when the pointer leaves. It
// doesn't turn. How far it goes grows faster than the pointer's distance d from the
// body: a·d + b·d² px along the line to the pointer. Fitted (round 3) to where the body
// settles with the pointer resting at (951, 587): 52 px; (321, 631): 18 px (body x ≈
// 521); (790, 697): x 558–563 and 15–19 px lower. Round 2's straight 0.13 × d put it
// ~10 px too far toward a near pointer.
export const drift = { a: 0.0335, b: 0.000225, lag: f(22) }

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
  lit: [187, 190, 255], // a folded wing turns pale periwinkle, keeping its blue // a fully folded wing turns pale lavender-white (#cac9f5 / #dcc5f6)
  navyLit: [89, 110, 212], // the navy cells by the body in the fold (#5c69d0)
  scan: [22, 49, 41], // a scan cell at its brightest (#1a382c averaged over 390 cells, lifted to the clip's mean green)
  sparkle: [[85, 168, 148], [97, 182, 160], [113, 201, 178], [142, 231, 210]], // the scan's mint (round 3: lit cells measured mean (109, 192, 163), brightest tenth (156, 244, 213))
  antenna: "#c5c7e2",
  line: "rgba(226, 227, 236, 0.3)",
  lineFar: "rgba(226, 227, 236, 0.18)", // the tracking lines, peak #646464–#737373
  point: "#b0b1c7", // the tracked points' squares
  rect: "#363636", // the hindwing rectangles
  tab: "#55555c", // the label tabs' borders
  corner: "#3a3a3e", // the corner label's border
  box: "#60d6c0", // the hub box
  tick: "#759d97",
  text: { lock: "#cecfdb", coords: "#b5b4bd", region: "#a9a8bc", corner: "#83828b" },
}

// Cells: each pixel is its cell's colour times the measured cell shape (wing-cells.ts):
// a 2 px core ~7 px tall whose glow falls off on every side (across a row 0.35, 0.40,
// 0.55 of the core; down a column it fades through the gap rows). A cell lit by a wave
// or a ping also blooms a little over its whole block.
export const cells = {
  // How bright a lit cell runs against its colour, and how much it blooms over its block
  // (round 3: matched to the wave cells' measured cores and glow, ~(150, 140, 212) with
  // glow ~75 on the rendered half, ~(95, 155, 155) with glow ~58 on the scan).
  hot: { scan: 1.0, rendered: 0.95 },
  bloom: { scan: 0.06, rendered: 0.04 },
  // Sparkles: mint streaks run out from the body across the scan, lighting its cells
  // hard as they pass. Measured (round 3): a lit cell's successor is most often the
  // next cell out; ~0.47 columns a frame (~200 px/s), radially from about the body's
  // middle; each cell lit 1–6 frames; ~91 of the scan's ~730 cells lit in a frame;
  // streaks start and end anywhere on the wing. Dash length and spacing are estimated.
  sparkle: {
    centre: { x: 539, y: 545 },
    speed: 200, // px/s, outward
    lane: 9.4, // a streak's width at 200 px from the centre, px (one row)
    period: 46, // px between dash starts along a lane
    dash: 20, // px lit in each dash
    chance: 0.5, // share of dashes present
    span: [90, 320] as [number, number], // how far a dash runs before it fades, px
  },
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
  flash: [252, 183, 231], // the first ~0.3 s of a wave are pink-white
  // (round 3: the band's cells measured lavender-violet with pink-white cores, mean core
  // ~(165, 145, 210), the brightest tenth ~(240, 205, 249); 8–9 cells wide (wave 1 past the
  // body, f326–334), with blue back behind it straight away)
  rendered: { front: 12, core: 54, back: 76, wake: 108, recover: 146, dim: 0.85, strength: 1, far: 0.9,
    colours: { front: [212, 204, 254], core: [222, 182, 248], pink: [230, 152, 238], white: [246, 224, 255], late: [198, 178, 250], back: [150, 128, 236], inner: [112, 205, 211] } },
  // (on the scan the ring keeps a pink-white line along its middle all the way across,
  // `line` px wide just inside the front: its brightest cells measured ~(210, 195, 232))
  scan: { front: 20, core: 62, back: 125, wake: 104, recover: 150, dim: 0.05, strength: 1, far: 0.9, line: 22,
    colours: { front: [83, 229, 242], core: [255, 138, 208], line: [236, 190, 236], late: [101, 230, 229], back: [13, 169, 182] } },
  // The scan's gaps: only some light as a wave passes, dimmer (its cells keep their pattern).
  gaps: { share: 0.5, strength: 0.6 },
  // The body stops a wave that crosses it. When the ring reaches the body, the body
  // flares (climbing over ~6 frames to ~1.75× at f309) and the far wing's band starts
  // from the body as a front that's nearly straight (a circle from the body squashed to
  // `flat` of its height), running out at the wave's speed; then the body drops below
  // rest (~0.77×, lowest ~f323) and recovers by ~f335. A click within `near` px of the
  // body stays one circle. Measured (round 3, waves 1 and 3).
  body: { near: 30, half: 11, flat: 0.6, flash: [225, 233, 255], gain: 1, rise: 0.1, peak: 0.03, hold: 0.09, fall: 0.25, dim: 0.77, dimUntil: 0.42, recover: 0.6 },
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
  cyan: [67, 221, 238],
  teal: [11, 110, 113],
  pink: [255, 213, 243],
  pinkDim: [124, 69, 122],
  // Running on the clip's first frame: (375, 628) 14 frames in, (812, 683) 2 in.
  start: [[20, f(14)], [12, f(2)]] as [number, number][],
}

// The HUD: a 53 × 35.5 box centred on the pointer with no easing (on the body,
// reading LOCK, only when there's no pointer), 7 px ticks out of its sides, and a
// label tab at +34.5 / −32.5 from its centre with an opaque black fill.
export const hud = { lineRun: 1.3, box: { w: 53, h: 35.5 }, tick: 7, tab: { dx: 34.5, dy: -32.5, h: 20 } }
