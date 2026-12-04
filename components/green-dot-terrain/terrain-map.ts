import { fbm, hash, simplex } from "@/components/green-dot-terrain/noise"
import { clipAfterglow, clipMap } from "@/components/green-dot-terrain/clip-map"
import { accents, dot, elevation, grid, map, palette, poster, ring, shares, shore, strays, tone, twinkle } from "@/components/green-dot-terrain/terrain-config"

export type Cell = {
  x: number
  y: number
  land: boolean
  colour: string
  size: number
  ink: Ink // the colours for this dot's size (small dots read paler in the clip)
  accent: boolean // a permanent white or yellow dot: twinkles skip it
  radius: number // distance from the ring's origin, px
  afterglow: boolean // shows yellow for a moment after the ring's white
}

type Tone = "mint" | "mid" | "dark"
type Ink = typeof palette.large
const inkFor = (small: boolean): Ink => (small ? palette.small : palette.large)

// The map the piece shows: the clip's own, or one generated from a seed.
export function terrainCells(): Cell[] {
  return map.source === "clip" ? clipCells() : buildMap(map.seed)
}

// The clip's own map, sampled cell by cell (clip-map.ts).
export function clipCells(): Cell[] {
  const look: Record<string, keyof Ink> = { d: "dark", m: "mid", l: "mint", w: "white", y: "yellow" }
  const cells: Cell[] = []
  clipMap.forEach((row, r) => {
    for (let c = 0; c < grid.cols; c++) {
      const code = row[c]
      const x = grid.offsetX + c * grid.pitch
      const y = grid.offsetY + r * grid.pitch
      const k = code.toLowerCase()
      const empty = code === "."
      // A dot with no land beside it (4 ways) is a stray on the water: it takes the ring but never twinkles.
      const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => (clipMap[r + dy]?.[c + dx] ?? ".") !== ".")
      cells.push({
        x,
        y,
        land: !empty && near,
        colour: empty ? "" : inkFor(code === k)[look[k]],
        size: empty ? 0 : code === k ? dot.small : dot.full,
        ink: inkFor(code === k),
        accent: k === "w" || k === "y",
        radius: Math.hypot(x - ring.origin[0], y - ring.origin[1]),
        afterglow: clipAfterglow.has(r * grid.cols + c),
      })
    }
  })
  return cells
}

// A map generated from a seed, following the clip's measured rules: every cell's dot,
// decided once from the seeds.
export function buildMap(seed = elevation.seed): Cell[] {
  const ground = simplex(seed)
  const warp = simplex(seed + 1)
  const fine = simplex(tone.seed)
  const sizes = simplex(tone.seed + 1)
  const widthNoise = simplex(shore.seed)
  const { cols, rows, pitch, offsetX, offsetY } = grid
  const n = cols * rows

  // Elevation: domain-warped fractal noise gives the coastline its fingers and hooks.
  const e = new Float64Array(n)
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const wx = c + elevation.warp * warp(c / 50, r / 50)
      const wy = r + elevation.warp * warp(c / 50 + 9.1, r / 50 - 3.7)
      e[r * cols + c] = fbm(ground, wx * elevation.scale, wy * elevation.scale, elevation.octaves)
    }
  const sorted = Array.from(e).sort((a, b) => a - b)
  const q = (f: number) => sorted[Math.min(n - 1, Math.floor(f * n))]
  const waterBelow = q(shares.water)
  const stubBelow = q(shore.stubBelow)
  const isWater = (c: number, r: number) => c >= 0 && r >= 0 && c < cols && r < rows && e[r * cols + c] < waterBelow

  // Each land cell's straight-line distance to the nearest water cell, in cells.
  const dist = new Float64Array(n)
  const reach = 5
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      if (isWater(c, r)) continue
      let best = 99
      for (let dy = -reach; dy <= reach; dy++)
        for (let dx = -reach; dx <= reach; dx++) if (isWater(c + dx, r + dy)) best = Math.min(best, Math.hypot(dx, dy))
      dist[r * cols + c] = best
    }

  // Per cell: a tone and whether the dot is small. null tone = empty.
  const toneOf: (Tone | null)[] = new Array(n).fill(null)
  const small = new Uint8Array(n)
  const fixed = new Uint8Array(n) // decided by the shore; the interior pass skips it

  // The mint shoreline: every land cell within a band of the water. The band's width
  // wanders smoothly: two cells in most places, a staircase on diagonals, three in some.
  // Low land further in is mint too.
  const coast: number[] = []
  for (let i = 0; i < n; i++) {
    const c = i % cols
    const r = (i / cols) | 0
    if (dist[i] === 0) {
      // Water, bar a rare stray dot.
      if (hash(c, r, 1) < strays) {
        toneOf[i] = hash(c, r, 2) < 0.5 ? "mid" : "dark"
        small[i] = hash(c, r, 3) < 0.5 ? 1 : 0
      }
      fixed[i] = 1
      continue
    }
    if (dist[i] === 1) coast.push(i)
    const width = shore.width + shore.vary * widthNoise(c * shore.scale, r * shore.scale)
    if (dist[i] <= width || e[i] < stubBelow) {
      toneOf[i] = "mint"
      small[i] = hash(c, r, 7) < shore.smallMint ? 1 : 0
      fixed[i] = 1
    }
  }
  // The cells touching the water: the lowest of them (loosely) are a ragged fringe,
  // mostly small dots, the rest stay mint. Exposed points are likelier fringe.
  const byE = [...coast].sort((a, b) => e[a] - e[b])
  const rank = new Map(byE.map((i, k) => [i, k / byE.length]))
  const key = (i: number) => (1 - shore.fringeJitter) * rank.get(i)! + shore.fringeJitter * hash(i, 0, 6)
  coast.sort((a, b) => key(a) - key(b))
  const fringe = Math.round(coast.length * shore.fringe)
  for (const i of coast.slice(0, fringe)) {
    toneOf[i] = hash(i, 0, 8) < tone.smallMid ? "mid" : "dark"
    small[i] = hash(i, 0, 9) < shore.fringeSmall ? 1 : 0
    fixed[i] = 1
  }

  // Inside the land: a few holes, then sizes and tones. Small dots come in patches (a
  // smooth noise, ranked), so each kind takes the clip's share of the whole grid.
  const inner: { i: number; s: number; t: number }[] = []
  for (let i = 0; i < n; i++) {
    if (fixed[i]) continue
    const c = i % cols
    const r = (i / cols) | 0
    if (hash(c, r, 3) < tone.holes) continue
    inner.push({
      i,
      s: fbm(sizes, c * tone.sizeScale, r * tone.sizeScale, 2) + tone.sizeGrain * (hash(c, r, 10) - 0.5),
      t: fbm(fine, c * tone.scale, r * tone.scale, 2) + tone.grain * (hash(c, r, 4) - 0.5),
    })
  }
  const smallSoFar = small.reduce((a, b) => a + b, 0)
  const nSmall = Math.max(0, Math.round(shares.small * n) - smallSoFar)
  inner.sort((a, b) => a.s - b.s)
  inner.forEach(({ i }, k) => (small[i] = k < nSmall ? 1 : 0))
  // Large interior dots: the top of the tone noise is mid green, the rest dark.
  const large = inner.filter(({ i }) => !small[i]).sort((a, b) => a.t - b.t)
  const nMid = Math.round(shares.midLarge * n)
  large.forEach(({ i }, k) => (toneOf[i] = k >= large.length - nMid ? "mid" : "dark"))
  // Small interior dots: dark or mid by the same noise.
  for (const { i, t } of inner) if (small[i]) toneOf[i] = t > 0.1 ? "mid" : "dark"

  const cells: Cell[] = []
  for (let i = 0; i < n; i++) {
    const c = i % cols
    const r = (i / cols) | 0
    const x = offsetX + c * pitch
    const y = offsetY + r * pitch
    const t = toneOf[i]
    const land = dist[i] > 0 && t !== null
    // Permanent accents, scattered singly over the land.
    const a = hash(c, r, 11)
    const accent = land && a < accents.white + accents.yellow
    const ink = inkFor(small[i] === 1)
    const colour = !t ? "" : accent ? (a < accents.white ? ink.white : ink.yellow) : ink[t]
    cells.push({
      x,
      y,
      land,
      colour,
      size: !t ? 0 : small[i] ? dot.small : dot.full,
      ink,
      accent,
      radius: Math.hypot(x - ring.origin[0], y - ring.origin[1]),
      afterglow: hash(c, r, 12) < ring.afterglow,
    })
  }
  return cells
}

// Is this cell twinkling at this 10 Hz step? Each tick, a fresh random few.
export function twinkleAt(cell: Cell, step: number, index: number): boolean {
  if (!cell.land || cell.accent) return false
  return hash(index, step, 13) < twinkle.chance
}

// The ring's colour on this cell at time t (s into the loop), or null.
export function ringAt(cell: Cell, index: number, t: number): string | null {
  if (!cell.size) return null
  const { speed, hold, firstRadius, fadeFrom, fadeTo, fadePower, skipFrom, skipSpan, skipMax } = ring
  for (let w = 0; w < ring.starts.length; w++) {
    const t0 = ring.starts[w]
    const jitter = ring.jitter * (2 * hash(index, w, 14) - 1)
    const on = t0 + Math.max(cell.radius, firstRadius) / speed + jitter
    if (t < on) continue
    // Full hold inside fadeFrom; further out, a falling share hold the full 13 frames,
    // the rest a random 1–12, and some are skipped altogether.
    const reach = Math.min(1, Math.max(0, (fadeTo - cell.radius) / (fadeTo - fadeFrom))) ** fadePower
    let off = t0 + cell.radius / speed + hold + jitter
    let full = true
    if (hash(index, w, 15) >= reach) {
      full = false
      const skip = Math.min(skipMax, Math.max(0, (cell.radius - skipFrom) / skipSpan))
      if (hash(index, w, 16) < skip) continue
      off = on + (1 + Math.floor(hash(index, w, 17) * 12)) / poster.fps
    }
    if (t < off) return cell.ink.flash
    if (full && cell.afterglow && t < off + ring.afterglowHold) return cell.ink.yellow
  }
  return null
}
