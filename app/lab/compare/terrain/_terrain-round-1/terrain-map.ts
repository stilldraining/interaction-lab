// The green dot terrain's round 1 (2026-12-02), the Libraries comparison pages' own
// copy of components/green-dot-terrain/round-1/terrain-map.ts (only the imports
// differ), so changing the piece can't change these pages.
import { fbm, hash, simplex } from "./noise"
import { bands, dot, elevation, flash, grid, palette, poster, strays, tone, twinkle } from "./terrain-config"

export type Cell = {
  x: number
  y: number
  land: boolean
  colour: string
  size: number
  flashAt: number // this cell's value of the flash field
  dither: number // a stable 0..1 per cell, for dithered edges
  hold: number // twinkle hold, in 10 Hz steps
  phase: number
}

// The fixed map: every cell's dot, decided once from the seeds.
export function buildMap(): Cell[] {
  const ground = simplex(elevation.seed)
  const warp = simplex(elevation.seed + 1)
  const fine = simplex(tone.seed)
  const zones = simplex(tone.seed + 1)
  const sweep = simplex(flash.seed)
  const { cols, rows, pitch, offsetX, offsetY } = grid

  const raw: { c: number; r: number; e: number }[] = []
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      // A little domain warp gives the coastline its fingers and hooks.
      const wx = c + elevation.warp * warp(c / 50, r / 50)
      const wy = r + elevation.warp * warp(c / 50 + 9.1, r / 50 - 3.7)
      raw.push({ c, r, e: fbm(ground, wx * elevation.scale, wy * elevation.scale, elevation.octaves) })
    }
  // Cut-offs are quantiles of the field, so each band's share matches the clip.
  const sorted = raw.map((k) => k.e).sort((a, b) => a - b)
  const q = (f: number) => sorted[Math.min(sorted.length - 1, Math.floor(f * sorted.length))]
  const water = q(bands.water)
  const shore = q(bands.shore)
  const belt = q(bands.smallBelt)

  const cells = raw.map(({ c, r, e }) => {
    const x = offsetX + c * pitch
    const y = offsetY + r * pitch
    const h = hash(c, r, 1)
    let colour = palette.dark
    let size = dot.full
    const land = e >= water
    if (!land) {
      // Water: empty, bar a rare stray dot.
      colour = h < strays ? palette.mid : ""
      size = h < strays ? dot.small : 0
    } else if (e < shore) {
      colour = palette.mint
    } else {
      const t = fbm(fine, c * tone.scale, r * tone.scale, 2) + 0.35 * (hash(c, r, 2) - 0.5)
      if (e < belt || zones(c * tone.zoneScale, r * tone.zoneScale) < tone.smallZoneBelow) {
        colour = palette.small
        size = hash(c, r, 3) < tone.tinyChance ? dot.tiny : dot.small
      } else colour = t > tone.midAbove ? palette.mid : palette.dark
    }
    // The flash field: distance from the wave's origin, roughened by noise. It's
    // ranked among land cells below.
    const dx = x / poster.width - flash.origin[0]
    const dy = (y - flash.origin[1] * poster.height) / poster.width
    const flashAt = Math.hypot(dx, dy) + flash.roughness * fbm(sweep, c * flash.scale, r * flash.scale, 3)
    return {
      x,
      y,
      land,
      colour,
      size,
      flashAt,
      dither: hash(c, r, 4),
      hold: twinkle.minHold + Math.floor(hash(c, r, 5) * (twinkle.maxHold - twinkle.minHold + 1)),
      phase: Math.floor(hash(c, r, 6) * 64),
    }
  })
  // Rank the flash field among land cells, so it runs evenly from 0 to 1.
  const land = cells.filter((k) => k.land).sort((a, b) => a.flashAt - b.flashAt)
  land.forEach((k, i) => (k.flashAt = i / (land.length - 1)))
  return cells
}

// Is this cell twinkling at this 10 Hz step, and in which colour?
export function twinkleAt(cell: Cell, step: number, index: number): string | null {
  if (!cell.land || !cell.size) return null
  const cycle = Math.floor((step + cell.phase) / cell.hold)
  const h = hash(index, cycle, 7)
  if (h >= twinkle.lit) return null
  return h < twinkle.lit * twinkle.yellow ? palette.yellow : palette.white
}

// Is this cell white under a flash at time t (s into the loop)?
export function flashedAt(cell: Cell, t: number): boolean {
  if (!cell.land || !cell.size) return false
  const range = flash.to - flash.from
  for (const start of flash.starts) {
    const s = t - start
    if (s < 0 || s > flash.sweep + flash.linger * 3) continue
    const p = Math.min(1, s / flash.sweep)
    const level = flash.from + range * p ** 1.25 // eased in: the clip starts slow
    // The band swells and shrinks as it goes, so the white builds to a peak and
    // falls straight off, as in the clip.
    const width = flash.width * Math.sin(Math.PI * p) ** 2
    const d = level - cell.flashAt // > 0 once the band has reached the cell
    if (d < 0) continue
    // The band's leading edge, dithered.
    if (d < flash.soft) return cell.dither < d / flash.soft
    if (d < width) return true
    // Behind the band: cells stay white for a moment, thinning out as they drain.
    const since = Math.max(0, d - width) / (range / flash.sweep) + Math.max(0, s - flash.sweep)
    const keep = Math.exp(-since / flash.linger)
    if (cell.dither < keep) return true
  }
  return false
}
