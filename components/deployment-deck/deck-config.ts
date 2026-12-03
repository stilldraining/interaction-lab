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
// Colours: lit cells and the edge column, sampled from each stage's bar.
export const stages: Stage[] = [
  {
    id: "init", label: "Initializing", icon: CogGlyph, seconds: 2.4, colour: "#49889f", edge: "#53b9d8",
    logs: ["Running build in Washington, D.C. (iad1)", "Retrieving list of deployment files…"],
  },
  {
    id: "clone", label: "Cloning", icon: TrayGlyph, seconds: 1.9, colour: "#7465a8", edge: "#b9a8e8",
    logs: ["Cloning github.com/acme/storefront (Branch: main, Commit: 3f2c81e)", "Cloning completed: 412ms"],
  },
  {
    id: "install", label: "Installing", icon: BoxGlyph, seconds: 3.8, colour: "#9c527a", edge: "#c9639b",
    logs: ['Running "bun install"', "Resolving 1,284 packages…", "Linked 1,284 packages in 2.1s"],
  },
  {
    id: "build", label: "Building", icon: LayersGlyph, seconds: 4.6, colour: "#9d894c", edge: "#d2b444",
    logs: ['Running "next build"', "Creating an optimized production build…", "Compiled successfully", "Collecting page data…"],
  },
  {
    id: "deploy", label: "Deploying", icon: RocketGlyph, seconds: 2.7, colour: "#4f9679", edge: "#5dd3a1",
    logs: ["Uploading build outputs…", "Deploying to 18 regions…"],
  },
]
export const failColour = "#eb5271" // sampled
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
  bar: { top: 34, height: 55.7, radius: 7 }, // top rounded from 33.7 so the canvas sits on whole pixels
  logTop: 98.8,
  chipsTop: 38,
}

// The LED bar's cells.
export const led = {
  rows: 16,
  pitch: 2.957,
  cell: 2.0,
  padX: 4,
  padY: 4.7,
  // Fill edge share of the bar: a·(1 − e^(−k·u)), u = share of the stage elapsed.
  fill: { a: 0.959, k: 1.4 },
  chevron: { period: 28, speed: 20.3, slant: 1.15 }, // cells, cells/s, cells per row
  ramp: 13, // cells behind the edge that pack denser and brighter
  glow: 22, // cells ahead of the edge the colour tints
  spark: { speed: 965, width: 3 }, // px/s, cells
  twinkle: { every: 0.133, share: 0.02 },
  unlitCell: "#343434",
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
