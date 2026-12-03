// The green dot terrain's round 1 (2026-12-02), the Libraries comparison pages' own
// copy of components/green-dot-terrain/round-1/terrain-config.ts, so changing the
// piece can't change these pages.
// dakshpixelup's green dot terrain, measured from the clip (1080 × 1350, 60 fps, a
// 6 s loop). Canvas px at the poster's own size. Tune here.

export const poster = { width: 1080, height: 1350, loop: 6 }

// The dot grid: 80 × 100 cells on a 13.5 px pitch (fitted to every dot centre).
export const grid = { cols: 80, rows: 100, pitch: 13.5, offsetX: 7.5, offsetY: 6 }

// Dot diameters, px: most dots are full size; small and tiny ones fill some patches.
export const dot = { full: 11, small: 6, tiny: 3.5 }

// Colours: the ground sampled flat, and each tone the average of its dots'
// centres (3 × 3 px) across the whole first frame. Dots are flat fills.
export const palette = {
  ground: "#022512",
  mint: "#83dc90",
  mid: "#418e58",
  dark: "#24623f",
  small: "#336148",
  white: "#eef3e4",
  yellow: "#fad44f",
}

// The map is one elevation field cut into bands. Each band is a share of all
// cells, counted from the clip's first frame: water 44%, mint 12%, small dots 20%,
// dark 15%, mid 7%. The mint is all shoreline, 2–3 cells thick, around the coast
// and around lakes and channels; it isn't contour lines. The cut-offs are
// quantiles of the field, so the shares come out the same whatever the seed.
export const bands = {
  water: 0.44,
  shore: 0.561, // mint from the water's edge up to here
  smallBelt: 0.64, // small dots just inland of the shore
}

// Elevation: fractal noise at the scale of the clip's islands and fingers.
export const elevation = { seed: 7, scale: 1 / 34, octaves: 2, warp: 9 }
// Tone inside the land: a fine noise picks dark or mid, in patches. Small dots
// fill a belt just inland of the shore, and whole zones where a broader noise is low.
export const tone = { seed: 19, scale: 1 / 9, midAbove: 0.12, zoneScale: 1 / 22, smallZoneBelow: -0.38, tinyChance: 0.08 }

// Rare stray dots on the water.
export const strays = 0.004

// Twinkles: about 130–150 lit at once (¾ white, ¼ yellow). They step at 10 Hz, and
// about one in ten changes on each step.
export const twinkle = { hz: 10, lit: 0.03, yellow: 0.23, minHold: 4, maxHold: 16 }

// The flash: one wave, replayed at the clip's times. It spreads out from a point
// on the left, roughened by noise: the clip's white starts mid-left, crosses the
// middle as a diagonal band and drains at the bottom and top right. The field is
// ranked among land cells (0..1), so the band's width is a share of the land.
export const flash = {
  starts: [0.72, 2.33, 3.8],
  origin: [0.42, 0.42] as [number, number], // as fractions of the poster
  seed: 31,
  scale: 1 / 26,
  roughness: 0.22, // noise added to the distance, in poster widths
  from: 0,
  to: 1.1,
  sweep: 0.8, // s for the band's level to cross from `from` to `to`
  width: 0.38, // share of the land inside the band at its widest
  soft: 0.08, // dithered leading edge
  linger: 0.07, // s that passed cells keep a chance of staying white
}
