// The field: a cell video read from the clip, drawn on the clip's 13 px grid.
// Each frame stores, per cell, a background colour, a glyph and its colour, and a bead colour
// (tools/threat-map-hero/transcribe.mjs and encode.mjs). Here they're decoded and drawn.
import { structure } from "./threat-map-config"
import { GLYPHS } from "./data/glyphs"

export type Clip = { frames: number; bgPalette: number[]; inkPalette: number[]; beadPalette: number[]; data: string }
export type Decoded = { frames: number; planes: Uint8Array; bg: string[]; ink: string[]; bead: string[]; beadDark: string[] }

const { cols, rows, pitch, x0, y0 } = structure.grid
const NC = cols * rows
const DOT = GLYPHS.indexOf("·") + 1
const hex = (v: number) => "#" + v.toString(16).padStart(6, "0")
const darken = (v: number, k: number) => {
  const r = ((v >> 16) & 255) * k, g = ((v >> 8) & 255) * k, b = (v & 255) * k
  return `rgb(${r | 0},${g | 0},${b | 0})`
}

export async function decode(clip: Clip): Promise<Decoded> {
  const bin = Uint8Array.from(atob(clip.data), (c) => c.charCodeAt(0))
  const stream = new Blob([bin]).stream().pipeThrough(new DecompressionStream("deflate"))
  const planes = new Uint8Array(await new Response(stream).arrayBuffer())
  const FS = NC * 4
  for (let i = FS; i < planes.length; i++) planes[i] ^= planes[i - FS] // undo the frame-to-frame delta
  return {
    frames: clip.frames,
    planes,
    bg: clip.bgPalette.map(hex),
    ink: clip.inkPalette.map(hex),
    bead: clip.beadPalette.map(hex),
    beadDark: clip.beadPalette.map((v) => darken(v, structure.bead.centreScale)),
  }
}

// Draws frame f (0-based) into a context whose units are the clip's pixels.
export function drawFrame(ctx: CanvasRenderingContext2D, d: Decoded, f: number) {
  const o = f * NC * 4
  const P = d.planes
  // backgrounds: whole cells, edges on whole pixels
  for (let j = 0; j < rows; j++) {
    const y = y0 + j * pitch - 6
    for (let i = 0; i < cols; i++) {
      ctx.fillStyle = d.bg[P[o + j * cols + i]]
      ctx.fillRect(x0 + i * pitch - 6, y, pitch, pitch)
    }
  }
  ctx.font = structure.glyphFont
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  const r = structure.bead.radius
  for (let idx = 0; idx < NC; idx++) {
    const cx = x0 + (idx % cols) * pitch, cy = y0 + Math.floor(idx / cols) * pitch
    const bead = P[o + 3 * NC + idx]
    if (bead) {
      ctx.fillStyle = d.bead[bead - 1]
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = structure.bead.outline // the clip's beads sit in a thin dark ring
      ctx.lineWidth = 1.5
      ctx.stroke()
      ctx.fillStyle = d.beadDark[bead - 1]
      ctx.font = structure.bead.centreFont
      ctx.fillText("+", cx, cy)
      ctx.font = structure.glyphFont
      continue
    }
    const g = P[o + NC + idx]
    if (!g) continue
    ctx.fillStyle = d.ink[P[o + 2 * NC + idx] - 1]
    if (g === DOT) {
      // the clip's dots are tiny crosses, 3 px across, 1.5 px above the cell centre (measured)
      ctx.fillRect(cx - 1, cy - 2, 3, 1)
      ctx.fillRect(cx, cy - 3, 1, 3)
      continue
    }
    ctx.fillText(GLYPHS[g - 1], cx, cy)
  }
}
