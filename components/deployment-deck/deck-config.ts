import { type ComponentType } from "react"

import { BoxGlyph, CogGlyph, LayersGlyph, RocketGlyph, TrayGlyph, type GlyphProps } from "@/components/deployment-deck/deck-icons"

// stoicdesignn's deployment deck. Round 2: every value here is measured from the
// clip (3272 × 2160, true 60 fps) at a third of its size, so clip px ÷ 3 = CSS px.
// The concept file's round 2 table says how each was measured. Tune here.

export type Stage = {
  id: string
  label: string
  icon: ComponentType<GlyphProps>
  seconds: number
  colour: string // lit LED cells
  edge: string // the fill edge column, the spinner arc and the row wash
  logs: string[]
}

// Durations as the clip's chips report them (and as its log clock confirms).
// Colours: lit cells and the edge column, sampled from each stage's bar, in the
// browser's decode of the clip (BT.709; round 3 converted them from BT.601). Lit
// colours then nudged so the piece, encoded as the clip was (H.264 4:2:0), reads as
// the clip does (round 3).
export const stages: Stage[] = [
  {
    id: "init", label: "Initializing", icon: CogGlyph, seconds: 2.4, colour: "#4384a1", edge: "#4ab1db",
    logs: ["Running build in Washington, D.C. (iad1)", "Retrieving list of deployment files…"],
  },
  {
    id: "clone", label: "Cloning", icon: TrayGlyph, seconds: 1.9, colour: "#7268a5", edge: "#baadea",
    logs: ["Cloning github.com/acme/storefront (Branch: main, Commit: 3f2c81e)", "Cloning completed: 412ms"],
  },
  {
    id: "install", label: "Installing", icon: BoxGlyph, seconds: 3.8, colour: "#a05b80", edge: "#d1709c",
    logs: ['Running "bun install"', "Resolving 1,284 packages…", "Linked 1,284 packages in 2.1s"],
  },
  {
    id: "build", label: "Building", icon: LayersGlyph, seconds: 4.6, colour: "#a78a41", edge: "#d6b03f",
    logs: ['Running "next build"', "Creating an optimized production build…", "Compiled successfully", "Collecting page data…"],
  },
  {
    id: "deploy", label: "Deploying", icon: RocketGlyph, seconds: 2.7, colour: "#489379", edge: "#53c5a1",
    logs: ["Uploading build outputs…", "Deploying to 18 regions…"],
  },
]
export const failColour = "#f86370" // sampled, in the browser's decode (BT.709)
export const failAt = { stage: 3, after: 2.75, label: "2.8" } // "Building failed after 2.8s"

// Time, s. The clip opens on a pending deck (no cells, no timer) for `pending`;
// the bar then starts, and the first stage's clock zero comes `lead` later. A
// Redeploy starts the bar and clock together.
export const timing = {
  pending: 0.167,
  lead: 0.133,
  logBeat: 1.4, // log lines change every 1.4 s from the stage's start
}

// The log clock: 11:34:27.231 at the first stage's clock zero. The clip's own
// stamps (real clock jitter included) for its two runs; later runs count on.
const hms = (s: number) => (11 * 3600 + 34 * 60 + s) * 1000
export const clockStart = hms(27.231)
export const clipStamps = [
  [27.231, 29.636, 31.542, 35.352, 39.957].map(hms),
  [45.415, 47.824, 49.729, 53.535, 58.14].map(hms),
]

// Geometry, CSS px.
export const deck = {
  width: 567,
  front: 131, // every card's height
  radius: 12,
  row: 29.6, // a finished stage shows this much of its card
  rowInset: 10, // each row up is this much narrower per side
  maxRows: 3,
  peekGap: 8.9, // each card still to come shows this much below the one in front
  peekInsets: [12, 23, 31], // and is this much narrower per side
  controlsGap: 58.7, // front card's bottom edge to the controls
  offsetX: -7, // the clip's deck sits 7 px left of centre
  stageHeight: 400, // the fixed box the deck is laid out in
  anchor: 102.3, // top of the rows with none, in that box (the clip, 720 tall)
}

// The front card's insides, CSS px from its top-left.
export const card = {
  padX: 15,
  header: 32, // header row height; text centred in it
  // top rounded from 33.7 so the canvas sits on whole pixels. Radius: the clip's well
  // corner curves over ~23 clip px, 1.5× round 2's 7 px (measured at full size, round 3).
  bar: { top: 34, height: 55.7, radius: 10 },
  logTop: 98.8,
  chipsTop: 38,
}

// The LED bar's cells. Round 3 re-measured every value here cell by cell on the clip's
// full-resolution frames (tools/deployment-deck/cellmap.mjs), all five stages.
export const led = {
  // The clip's grid is 180 × 16 on a 2.95 px pitch (measured). Here the pitch is a whole
  // 3 px, so every cell lands on whole device pixels and stays crisp; 177 columns fill
  // the same width (invented rounding: the pattern is 1.6 % larger).
  rows: 16,
  cols: 177,
  pitch: 3,
  cell: 2, // measured: ~6 of 8.86 clip px
  // Fill edge share of the bar: a·(1 − e^(−k·u)), u = share of the stage elapsed.
  fill: { a: 0.959, k: 1.4 },
  // The lit pattern (measured; reproduces 94.7 % of the clip's cells). Each row has a
  // density 0.5 + 0.5·cos(2π(c − x)/period), x = offset + speed·t +
  // wave.amp·sin(2π(r + wave.speed·t)/wave.rows + wave.phase), t = s since the stage's
  // bar started; a cell is lit where 16·density beats its 4 × 4 Bayer rank + 0.5.
  pattern: { period: 28, speed: 22.19, offset: 8.3, wave: { amp: 6.3, rows: 7, speed: 1.44, phase: 3.19 } },
  bayer: [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5],
  ],
  gap: 0.34, // unlit cells behind the edge: the well's colour this far towards the lit colour (measured)
  // The edge: the edge column and the three behind it are always lit, shading from the
  // edge colour to the lit colour (measured, all stages).
  solid: [0, 0.5, 0.83, 1],
  // Ahead of the edge the grey cells take the edge colour, most at the edge, fading over
  // `reach` cells (measured: ~18 % at the edge, gone by ~22).
  haze: { mix: 0.18, reach: 21 },
  // The well itself glows in the edge colour around the edge, between the cells too:
  // `behind` and `ahead` at the edge, easing out over `reach` cells each way (measured
  // on the gaps between cells, round 3).
  glow: { behind: 0.2, ahead: 0.18, reach: 22 },
  // A soft whitish pulse runs through the lit cells: its centre passes the first column
  // `first` s into the stage, then every `every` s, at `speed` cells/s, Gaussian `sigma`
  // cells; at its peak lit cells go `lit` of the way to `towards`, gaps `gap` (measured).
  // Reaching the edge it washes over the solid edge block, rests there `hold` s, then
  // fades over `fadeOut` s (seen in the clip, Installing 5.45–5.85 s; reviewer's check 1).
  pulse: { first: 0.5, every: 1.92, speed: 125, sigma: 9, lit: 0.5, gap: 0.08, towards: "#b4b4b4", hold: 0.3, fadeOut: 0.15 },
  // The spark sweeps the unfilled cells as a stage starts: a soft comet in the edge
  // colour, its weights from 4 cells behind its head to 2 ahead (measured).
  spark: { speed: 327, trail: [0.1, 0.2, 0.45, 0.71, 1, 0.7, 0.25] }, // cells/s
  twinkle: { every: 0.14, share: 0.015, colour: "#7c7c7c" }, // measured: 8–9 frame lives
  fade: 7.5, // the last cells fade into the well (measured: gone at the last column)
  unlitCell: "#333333", // measured
  well: "#181818",
  staticEvery: 0.1, // s between red static re-rolls on failure
}

// Motion, s. Each was fitted to the clip's edges frame by frame.
export const motion = {
  lift: 12, // px the old front card rises past its row slot
  liftPeak: 0.19,
  tilt: 16, // deg the old front card tips back as it hands over (edges lean, wider at the bottom)
  tiltFor: 0.2,
  perspective: 1000,
  settle: 0.42,
  rowMove: 0.3,
  controlsMove: 0.33, // the controls ease down with the deck
  rowDelay: 0.1, // rows above wait this long when the deck doesn't re-centre
  enterRise: 6, // px the new front card rises past its slot
  enterIn: 0.3,
  enterFrom: [7, 22], // px below its place the new front card starts: deck re-centring, deck full
  bodyHold: 0.2, // the new card's body stays empty this long
  bodyIn: 0.15,
  wash: { start: 0.15, sweep: 0.15, end: 0.5 },
  logSwap: 0.12, // old line blurs up and out in ~2 frames; the new one blurs in from 4 px below
  chipsAt: 0.32, // after the Deployed card's fold
  doneHold: 0.16, // the Deploying card stays on top this long as Deployed arrives
  chipStagger: 0.045,
  chipIn: 0.12,
  checkAt: 0.38,
  checkFill: 0.08,
  titleAt: 0.62,
  evictFade: { at: 0.16, duration: 0.16 },
}
