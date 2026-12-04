// The field: a cell video read from the clip, drawn on the clip's 13 px grid.
// Each frame stores, per cell, a background colour, a glyph and its colour, and a bead colour
// (tools/threat-map-hero/transcribe.mjs and encode.mjs). Here they're decoded and drawn.
import { structure } from "./threat-map-config"
import { GLYPHS } from "./data/glyphs"

export type Clip = { frames: number; bgPalette: number[]; inkPalette: number[]; data: string }
export type Decoded = {
  frames: number
  planes: Uint8Array
  bgRgb: number[]
  bg: string[]
  ink: string[]
  small: HTMLCanvasElement
  smallImg: ImageData
}

const { cols, rows, pitch, x0, y0 } = structure.grid
const NC = cols * rows
const PL = 5 // planes a frame: cell colour, glyph, glyph colour, bead colour (5-6-5, two bytes)
const DOT = GLYPHS.indexOf("·") + 1
const hex = (v: number) => "#" + v.toString(16).padStart(6, "0")

export async function decode(clip: Clip): Promise<Decoded> {
  const bin = Uint8Array.from(atob(clip.data), (c) => c.charCodeAt(0))
  const stream = new Blob([bin]).stream().pipeThrough(new DecompressionStream("deflate"))
  const planes = new Uint8Array(await new Response(stream).arrayBuffer())
  const FS = NC * PL
  for (let i = FS; i < planes.length; i++) planes[i] ^= planes[i - FS] // undo the frame-to-frame delta
  const small = document.createElement("canvas")
  small.width = cols
  small.height = rows
  return {
    frames: clip.frames,
    planes,
    bgRgb: clip.bgPalette,
    bg: clip.bgPalette.map(hex),
    ink: clip.inkPalette.map(hex),
    small,
    smallImg: new ImageData(cols, rows),
  }
}

const near = (a: number, b: number) => {
  const dr = ((a >> 16) & 255) - ((b >> 16) & 255), dg = ((a >> 8) & 255) - ((b >> 8) & 255), db = (a & 255) - (b & 255)
  return dr * dr + dg * dg + db * db < structure.edgeDistance * structure.edgeDistance
}

// Draws frame f (0-based) into a context whose units are the clip's pixels.
export function drawFrame(ctx: CanvasRenderingContext2D, d: Decoded, f: number) {
  const o = f * NC * PL
  const P = d.planes
  // Backgrounds. The cell colours, scaled up smoothly (one pixel per cell, centred on the cells), carry the
  // clip's soft shading and the sweep's wave across a band; then cells on a band edge are redrawn flat, so
  // the edges stay hard steps on the grid, as in the clip.
  const img = d.smallImg.data
  for (let idx = 0; idx < NC; idx++) {
    const v = d.bgRgb[P[o + idx]]
    img[idx * 4] = (v >> 16) & 255
    img[idx * 4 + 1] = (v >> 8) & 255
    img[idx * 4 + 2] = v & 255
    img[idx * 4 + 3] = 255
  }
  d.small.getContext("2d")!.putImageData(d.smallImg, 0, 0)
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = "medium"
  ctx.drawImage(d.small, x0 - pitch / 2, y0 - pitch / 2, cols * pitch, rows * pitch)
  for (let j = 0; j < rows; j++) {
    const y = y0 + j * pitch - 6
    for (let i = 0; i < cols; i++) {
      const v = d.bgRgb[P[o + j * cols + i]]
      const edge =
        (i > 0 && !near(v, d.bgRgb[P[o + j * cols + i - 1]])) ||
        (i < cols - 1 && !near(v, d.bgRgb[P[o + j * cols + i + 1]])) ||
        (j > 0 && !near(v, d.bgRgb[P[o + (j - 1) * cols + i]])) ||
        (j < rows - 1 && !near(v, d.bgRgb[P[o + (j + 1) * cols + i]]))
      const last = i === cols - 1 // the last column runs to the edge (x 1079)
      if (!edge && !last && j > 0 && j < rows - 1) continue
      ctx.fillStyle = d.bg[P[o + j * cols + i]]
      ctx.fillRect(x0 + i * pitch - 6, y, last ? pitch + 5 : pitch, pitch)
    }
  }
  ctx.font = structure.glyphFont
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  const r = structure.bead.radius
  for (let idx = 0; idx < NC; idx++) {
    const cx = x0 + (idx % cols) * pitch, cy = y0 + Math.floor(idx / cols) * pitch
    const bead = (P[o + 3 * NC + idx] << 8) | P[o + 4 * NC + idx]
    if (bead) {
      const br = ((bead >> 11) & 31) * 255 / 31, bg = ((bead >> 5) & 63) * 255 / 63, bb = (bead & 31) * 255 / 31
      ctx.fillStyle = `rgb(${br | 0},${bg | 0},${bb | 0})`
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = structure.bead.rim // a faint dark edge
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(cx, cy, r + 0.5, 0, Math.PI * 2)
      ctx.stroke()
      const k = structure.bead.centreScale
      ctx.fillStyle = `rgb(${(br * k) | 0},${(bg * k) | 0},${(bb * k) | 0})` // the small dark centre dot
      ctx.fillRect(cx - 1, cy - 1, 3, 1)
      ctx.fillRect(cx, cy - 2, 1, 3)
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
