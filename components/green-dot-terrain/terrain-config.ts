// dakshpixelup's green dot terrain, measured from the clip (1080 × 1350, a true 60 fps,
// a 6 s loop). Canvas px at the poster's own size. Tune here.
// Round 2 (2026-12-03): every value re-measured frame by frame, by two blind studies and
// a per-cell timeline of all 360 frames.

export const poster = { width: 1080, height: 1350, loop: 6, fps: 60 }

// The dot grid: 80 × 100 cells on a 13.5 px pitch, filling the frame exactly. Dot centres
// at (i + ½) × 13.5 (fitted to ±0.15 px).
export const grid = { cols: 80, rows: 100, pitch: 13.5, offsetX: 6.75, offsetY: 6.75 }

// Which map: the clip's own, sampled cell by cell (clip-map.ts), or one generated
// from a seed by the rules below (a new coastline per seed, for new posters).
export const map = { source: "clip" as "clip" | "seed", seed: 24 }

// Two dot sizes only (the clip's size histogram has nothing between): 11 px and 5.3 px.
export const dot = { full: 11, small: 5.3 }

// Colours as a browser shows the clip (round 3, 2026-12-04): the clip carries no colour
// tag and browsers decode it as BT.709, so these are sampled from the clip played in
// Edge, the median of every dot's centre per kind over 13 quiet frames (ring white and
// afterglow from ring frames). Round 2's came from BT.601-decoded frames and ran a touch
// light and vivid. Small dots have their own colours: the video's chroma blur makes
// them paler than the large ones, and that's what the viewer sees.
export const palette = {
  ground: "#002213",
  large: {
    mint: "#7dd38f",
    mid: "#3c885a",
    dark: "#1f5c40",
    white: "#ecf0e7", // the permanent white dots
    yellow: "#fed458", // the permanent yellow dots and the afterglow
    flash: "#dff2de", // the ring and the twinkles: a slightly greener white
  },
  small: {
    mint: "#8ec8a0",
    mid: "#4a8067",
    dark: "#2b5644",
    white: "#daf2e3",
    yellow: "#efd567",
    flash: "#cff5e1",
  },
}
export type Tone = keyof typeof palette.large

// Each kind's count among the 8000 cells, measured: water 3654 cells (with 54 more
// single empty cells inside the land), small dots 1544, large dark 1227, large mint
// 914, large mid 530. Water is a quantile of the elevation field, so its share holds
// whatever the seed; the rest are counted out by rank.
export const shares = { water: 0.4568, small: 0.193, midLarge: 0.066 }

// The mint shoreline. Share of mint by straight-line distance to the water, in the clip:
// 1 cell 46%, √2 91%, 2 78%, √5 51%, ~3 16%, further 3–5%. So it's a band about two cells
// thick, a staircase on diagonals. Its width wanders with a smooth noise. The cells
// touching the water are a ragged fringe in about half the places: the lowest of them
// (loosely, by elevation) get small dots, a few large dark or mid. Low land further in
// (below `stubBelow`) is mint too: the clip's inland strokes and isthmuses.
export const shore = {
  seed: 23,
  width: 2.45, // cells
  vary: 0.9, // ± cells
  scale: 1 / 7,
  fringe: 0.54, // share of the water-touching cells that are fringe, not mint
  fringeSmall: 0.76, // of the fringe; the rest are large dark or mid
  fringeJitter: 0.45, // how loosely the fringe follows elevation
  stubBelow: 0.54,
  smallMint: 0.045, // share of mint dots drawn small (45 of 959)
}

// Elevation: fractal noise at the scale of the clip's islands and fingers. Seed 24 is the
// best of 1500 for overlap with the clip's own land and water.
export const elevation = { seed: 24, scale: 1 / 34, octaves: 2, warp: 9 }

// Inside the land. Size: small dots come in patches of tens of cells (a smooth noise,
// ranked). Colour: dark or mid by a finer noise plus per-cell grain. Interior share in
// the clip: large dark ~50%, small ~37%, large mid ~15%; small dots are 53% dark, 41% mid.
export const tone = { seed: 19, sizeScale: 1 / 9, sizeGrain: 0.25, scale: 1 / 12, grain: 0.3, smallMid: 0.42, holes: 0.012 }

// Rare stray dots on the water: 7 in the clip.
export const strays = 0.0019

// Permanent accents: 68 white and 46 yellow dots, scattered singly over the land, large
// and small in proportion.
export const accents = { white: 0.0158, yellow: 0.0107 }

// Twinkles: on a 10 Hz clock (changes land on frames 7, 13, 19 …), about 16 land dots
// turn white for exactly one tick, then go back.
export const twinkle = { hz: 10, chance: 0.0037 }

// The ring: a band of white that expands from one point in the water, at a constant
// 17.5 px a frame. Each dot it reaches snaps white for 13 frames, then snaps back. It
// first shows ~140 px out (everything closer lights at once); its trailing edge is
// linear from the centre. Beyond ~480 px it breaks up: a falling share of dots hold the
// full 13 frames, the rest hold a random 1–12, and more and more are skipped. About 4%
// of dots (always the same ones) show yellow for 5 frames after their white.
export const ring = {
  starts: [0.572, 2.193, 3.664], // s: when its radius would be 0
  origin: [486.5, 567.5] as [number, number], // px
  speed: 17.5 * 60, // px/s
  firstRadius: 140, // px
  hold: 13 / 60, // s
  jitter: 0.5 / 60, // ± s on each dot's onset
  fadeFrom: 480, // px: full hold for every dot inside this
  fadeTo: 805, // px: no full holds beyond this
  fadePower: 1.1,
  skipFrom: 640, // px: dots start being skipped
  skipSpan: 400, // px over which the skip chance rises by 1
  skipMax: 0.95,
  afterglow: 0.043, // share of dots with the yellow afterglow
  afterglowHold: 5 / 60, // s
}
