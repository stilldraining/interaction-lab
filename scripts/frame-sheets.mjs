// Frame sheets: what a thread looks at instead of the frames themselves. Made from the
// frames npm run frames:ref wrote (reference/<folder>/frames/media-N/), into
// reference/<folder>/sheets/media-N/ (out of git, like the frames; delete both after
// approval, keeping stretches.json and views.json).
//
// 1. The standard set (run it first):
//   npm run frames:sheets -- <reference folder> [--media N] [--area w:h:x:y] [--batch 8]
//        [--noise 10] [--move 0.0015] [--boost-step n] [--resuggest]
//   - timeline.png: the whole clip on one strip: thumbnails, how much changed in every
//     frame, second ticks, the suggested stretches shaded and numbered, repeats marked.
//   - overview-p01.png …: the whole clip at about 4 fps, 24–30 frames a page, cropped to
//     the area that changes (or --area).
//   - sNN-change.png: a change map for every stretch, twice: every pixel's change over
//     8 levels (the pointer's path shows as a trail, compression flicker as faint edges),
//     and brightened, every change of 2 levels or more (2 × 2 blocks), so a dark layer
//     that shifts by a few grey levels shows. Then the box the stretch's sheets are
//     cropped to, and its first, middle and last frames (and boosted copies of them when
//     the area is mostly dark).
//   - sNN-p1.png …: every frame of each stretch where something moved, cropped to what
//     changed, 24–30 a page. A quiet stretch gets them too when something changed inside
//     the piece's area: the pointer, or a faint change of 3+ levels (the rest and hover
//     stretches); its crop then takes in the faint change too.
//   - sNN-boost-p1.png …: brightened copies, for stretches whose area is mostly dark:
//     (v − bg) × gain, fixed for the stretch and written on the sheet. Every frame of a
//     quiet stretch; about 15 fps of a moving one (--boost-step n, 1 for every frame).
//   - stretches.json: the suggested stretches. The thread confirms or edits them (change
//     first/last, merge, split, set "kind": "moving" to get full-rate sheets of a stretch
//     marked quiet, "everyFrame": false to drop a quiet one's, or "area": [w, h, x, y] to
//     crop differently), sets "confirmed": true, and runs this again. A confirmed list is
//     used as it is, after checking it (bad frame numbers and repeated ids stop the run;
//     gaps and overlaps are reported). An unconfirmed list is re-suggested every run (any
//     edits are kept in stretches.previous.json, and the run says so). --resuggest
//     replaces a confirmed list (kept in stretches.previous.json too).
//   - sheets.json: every sheet in reading order, grouped into batches of about --batch
//     sheets (a stretch's sheets stay together; a stretch too big for one batch is split
//     with a one-page overlap, and so is a long move the tool split into stretches), so
//     helpers can each take a batch. Every batch lists the timeline and overview pages as
//     its "context": every helper gets the whole-clip view.
//   - views.json: every view made (frames, area, zoom, boost), to make the same views of
//     the piece's captures later (--piece).
//   stretches.json and views.json record the frames they were made from (rate, count,
//   first and last frame, size). If the frames are remade differently (another --fps, a
//   range), the tool says what changed: unconfirmed stretches are re-suggested, a
//   confirmed list stops the run, and close-ups made for the old frames are dropped.
//
// 2. Close-ups (as many as needed, added to sheets.json and views.json):
//   npm run frames:sheets -- <folder> [--media N] --closeup --frames 373-391 --area w:h:x:y
//        [--step 1] [--zoom 3] [--boost none|auto|<bg>:<gain>] [--name label]
//   Enlarged in whole steps with no smoothing, so pixel edges and grids stay countable;
//   a narrow area is enlarged further, to tiles at least 130 px wide.
//   --boost auto sets one background level and gain for the whole view from the area's
//   1st and 99th percentile, (v − bg) × gain, stated on the sheet; without --boost, a
//   dark area (brightness range under 30 levels) also gets a boosted copy automatically.
//
// 3. The same views of the piece (the checking step):
//   npm run frames:sheets -- <folder> [--media N] --piece <piece frames dir>
//        [--piece-first 1] [--views all|name,name] [--out dir] [--batch 8]
//   Every saved view (or the named ones) with the clip's frames, the piece's frames and
//   their difference under each, with the same frames, area, zoom and boost. Piece frame
//   k is clip frame (--piece-first + k − 1). Piece frames of another size are scaled to
//   the clip's first. Written to <piece dir>/sheets/ (or --out) with its own sheets.json;
//   a stretch's change map and its pages stay in one batch.
//
//   npm run frames:sheets -- <folder> [--media N] --batches   prints the batches again.
//
// Every frame is labelled under its tile (never over the picture) with its number and
// time from frames.json, and "rep" where the recorder dropped a frame and resampling
// repeated the one before. Tiles are spaced so labels never overlap, pages are at least
// 700 px wide so headers fit (long ones wrap), and every image stays within 1600 × 2000
// px (larger ones are shrunk before a model sees them). Coordinates are always full-size
// clip pixels.

process.env.UV_THREADPOOL_SIZE ??= "8"

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { frameIndex, frameLabel, listFrames, readRecord } from "./frame-files.mjs"

const { default: sharp } = await import("sharp")

export const MAX_W = 1600
export const MAX_H = 2000
const PAD = 6
const LABEL_H = 18
const HEADER_H = 46
// Room kept for a header that wraps onto extra lines, when sizing tiles.
const HEADER_RESERVE = 84
// The narrowest tile worth reading; smaller areas are enlarged in whole steps.
const MIN_TILE = 130
const MIN_PAGE_W = 700
const BG = { r: 48, g: 48, b: 48 }
// The brightened change map: changes from FAINT_FLOOR levels show, full colour at FAINT_FULL.
const FAINT_FLOOR = 2
const FAINT_FULL = 24
// A faint change counts (for a quiet stretch's crop and every-frame sheets) from this many levels.
const FAINT_BOX = 3

// ---------- Small helpers ----------

export async function pool(items, n, fn) {
  const out = new Array(items.length)
  let next = 0
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (next < items.length) {
        const k = next++
        out[k] = await fn(items[k], k)
      }
    })
  )
  return out
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const areaText = (a) => `${a[0]}×${a[1]}+${a[2]}+${a[3]}`
export const parseArea = (s) => s.split(/[:x+,]/).map(Number)
const boostText = (b) => (b ? `boosted: (v − ${b.bg}) × ${b.gain}` : "not boosted")
const compactJson = (value) =>
  JSON.stringify(value, null, 2).replace(/\[\n\s+([^[\]{}]*?)\n\s+\]/g, (_, inner) => `[${inner.replace(/,\n\s+/g, ", ")}]`)

/** A generous estimate of a line's width in px (Consolas or Segoe UI). */
const textW = (text, size = 12, { mono = true, bold = false } = {}) => Math.ceil(String(text).length * size * (bold ? 0.62 : mono ? 0.56 : 0.56)) + 6

/** Splits a line at " · " (then at spaces) so each piece fits in maxW. */
function wrap(text, size, bold, maxW) {
  const fits = (s) => textW(s, size, { mono: false, bold }) <= maxW
  if (fits(text)) return [text]
  const lines = []
  let line = ""
  const words = text.split(/( · | )/).filter((w) => w !== "")
  for (const w of words) {
    const next = line + w
    if (!line || fits(next.trimEnd())) line = next
    else {
      lines.push(line.replace(/( · | )$/, "").trimEnd())
      line = w.replace(/^ · |^ /, "")
    }
  }
  if (line.trim()) lines.push(line.trimEnd())
  return lines
}

/** A page header that's never cut off: widens the page (≥ 700 px) and wraps long lines. */
function makeHeader(title, detail, contentW) {
  const need = Math.max(textW(title, 14, { mono: false, bold: true }), detail ? textW(detail, 12, { mono: false }) : 0) + 2 * PAD
  const width = Math.min(MAX_W, Math.max(contentW, MIN_PAGE_W, need))
  const inner = width - 2 * PAD
  const texts = []
  let y = 18
  for (const l of wrap(title, 14, true, inner)) {
    texts.push({ x: PAD, y, text: l, size: 14, bold: true, mono: false, fill: "#ffffff" })
    y += 18
  }
  y += 1
  for (const l of detail ? wrap(detail, 12, false, inner) : []) {
    texts.push({ x: PAD, y, text: l, size: 12, mono: false, fill: "#c8c8c8" })
    y += 17
  }
  return { texts, h: Math.max(HEADER_H, y - 8), width }
}

/** One tile: a frame cropped to an area, scaled to w × h, optionally boosted. Raw RGB. */
export async function tile(file, area, w, h, { nearest = false, boost = null, frameSize = null } = {}) {
  let img = sharp(file).removeAlpha()
  if (frameSize) {
    const meta = await sharp(file).metadata()
    if (meta.width !== frameSize[0] || meta.height !== frameSize[1]) {
      const buf = await img.resize(frameSize[0], frameSize[1], { fit: "fill" }).raw().toBuffer()
      img = sharp(buf, { raw: { width: frameSize[0], height: frameSize[1], channels: 3 } })
    }
  }
  img = img.extract({ width: area[0], height: area[1], left: area[2], top: area[3] })
  if (w !== area[0] || h !== area[1]) img = img.resize(w, h, { fit: "fill", kernel: nearest ? "nearest" : "lanczos3" })
  if (boost) img = img.linear(boost.gain, -boost.bg * boost.gain)
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true })
  return info.channels === 3 ? data : stripAlpha(data, info.channels)
}

function stripAlpha(data, channels) {
  const out = Buffer.alloc((data.length / channels) * 3)
  for (let i = 0, j = 0; i < data.length; i += channels, j += 3) {
    out[j] = data[i]
    out[j + 1] = data[i + 1]
    out[j + 2] = data[i + 2]
  }
  return out
}

/** Writes one sheet: placed raw tiles, text, rectangles and an optional extra SVG layer. */
export async function compose({ width, height, items, texts = [], rects = [], svg = "", out }) {
  const layer = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${rects
    .map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${r.fill ?? "none"}" stroke="${r.stroke ?? "none"}" stroke-width="${r.sw ?? 1}"${r.dash ? ` stroke-dasharray="${r.dash}"` : ""}/>`)
    .join("")}${svg}${texts
    .map((t) => `<text x="${t.x}" y="${t.y}" font-family="${t.mono === false ? "Segoe UI, Arial, sans-serif" : "Consolas, Menlo, monospace"}" font-size="${t.size ?? 12}" font-weight="${t.bold ? 700 : 400}" fill="${t.fill ?? "#e8e8e8"}"${t.anchor ? ` text-anchor="${t.anchor}"` : ""}>${esc(t.text)}</text>`)
    .join("")}</svg>`
  await sharp({ create: { width, height, channels: 3, background: BG } })
    .composite([
      ...items.map((it) => ({ input: it.buf, raw: { width: it.w, height: it.h, channels: 3 }, left: it.x, top: it.y })),
      { input: Buffer.from(layer), left: 0, top: 0 },
    ])
    .png()
    .toFile(out)
}

/**
 * Grid size for a page of tiles: 6 across, 4–5 rows (24–30 a page), within the limits.
 * A narrow area is enlarged in whole steps (no smoothing) to tiles at least MIN_TILE
 * wide; a short, wide one gets fewer, wider tiles. rowsPerTile: tiles stacked per frame
 * (3 for clip over piece over difference); minRows: shrink tiles until this many fit.
 */
export function gridFor(area, { cols = 6, maxTileW = 256, rowsPerTile = 1, minRows = 4 } = {}) {
  const ratio = area[1] / area[0]
  const avail = MAX_H - HEADER_RESERVE - PAD
  let zoom = null
  let tileW = Math.min(maxTileW, Math.floor((MAX_W - PAD * (cols + 1)) / cols), area[0])
  if (area[0] < MIN_TILE) {
    zoom = Math.ceil(MIN_TILE / area[0])
    tileW = area[0] * zoom
  }
  let tileH = zoom ? area[1] * zoom : Math.round(tileW * ratio)
  if (!zoom && tileH < 40 && tileW < area[0]) {
    tileW = Math.min(area[0], Math.ceil(40 / ratio), MAX_W - 2 * PAD)
    tileH = Math.round(tileW * ratio)
    cols = Math.max(1, Math.min(cols, Math.floor((MAX_W - PAD) / (tileW + PAD))))
  }
  const band = (h) => rowsPerTile * (h + LABEL_H) + PAD
  const most = Math.ceil(30 / cols)
  const least = Math.min(minRows, most)
  let rows = Math.min(most, Math.floor(avail / band(tileH)))
  if (rows < least) {
    rows = least
    const maxTileH = Math.floor((avail / rows - PAD) / rowsPerTile) - LABEL_H
    zoom = zoom ? Math.floor(maxTileH / area[1]) || null : null
    if (zoom) {
      tileW = area[0] * zoom
      tileH = area[1] * zoom
    } else {
      tileH = Math.max(4, maxTileH)
      tileW = Math.max(4, Math.round(tileH / ratio))
    }
  }
  return { cols, rows, tileW, tileH, perPage: cols * rows, nearest: Boolean(zoom), zoom }
}

const scaleText = (g, area) => (g.zoom ? `tiles ×${g.zoom}, whole steps, no smoothing` : `tiles at ${(g.tileW / area[0]).toFixed(2)}×`)

// ---------- Change maps ----------

/**
 * Every pixel's range (max − min over R, G, B) across a list of frames, at map size; and
 * the faint map: each 2 × 2 block's brightness range (blocks average out compression
 * noise, so a change of a few levels over an area shows).
 */
export async function changeRange(files, mw, mh) {
  const n = mw * mh * 3
  const lo = new Uint8Array(n).fill(255)
  const hi = new Uint8Array(n)
  const fw = Math.max(1, mw >> 1)
  const fh = Math.max(1, mh >> 1)
  const flo = new Float32Array(fw * fh).fill(1e9)
  const fhi = new Float32Array(fw * fh).fill(-1e9)
  let first = null
  await pool(files, 8, async (file, k) => {
    const buf = await sharp(file).removeAlpha().resize(mw, mh, { fit: "fill" }).raw().toBuffer()
    if (k === 0) first = buf
    for (let i = 0; i < n; i++) {
      const v = buf[i]
      if (v < lo[i]) lo[i] = v
      if (v > hi[i]) hi[i] = v
    }
    for (let by = 0; by < fh; by++)
      for (let bx = 0; bx < fw; bx++) {
        let s = 0
        for (let dy = 0; dy < 2; dy++) {
          const row = (2 * by + dy) * mw
          for (let dx = 0; dx < 2; dx++) {
            const i = (row + 2 * bx + dx) * 3
            s += 0.299 * buf[i] + 0.587 * buf[i + 1] + 0.114 * buf[i + 2]
          }
        }
        const p = by * fw + bx
        const v = s / 4
        if (v < flo[p]) flo[p] = v
        if (v > fhi[p]) fhi[p] = v
      }
  })
  const range = new Uint8Array(mw * mh)
  for (let p = 0, i = 0; p < range.length; p++, i += 3) range[p] = Math.max(hi[i] - lo[i], hi[i + 1] - lo[i + 1], hi[i + 2] - lo[i + 2])
  const faint = new Float32Array(fw * fh)
  for (let p = 0; p < faint.length; p++) faint[p] = fhi[p] - flo[p]
  return { range, first, faint, fw, fh }
}

/** The box around real change: 8 × 8 blocks with at least 4 pixels changed by > 40. */
export function changeBox(range, mw, mh, scale, frameW, frameH, threshold = 40) {
  const B = 8
  let x0 = Infinity, y0 = Infinity, x1 = -1, y1 = -1
  for (let by = 0; by < mh; by += B)
    for (let bx = 0; bx < mw; bx += B) {
      let c = 0
      for (let y = by; y < Math.min(mh, by + B); y++) for (let x = bx; x < Math.min(mw, bx + B); x++) if (range[y * mw + x] > threshold) c++
      if (c >= 4) {
        x0 = Math.min(x0, bx)
        y0 = Math.min(y0, by)
        x1 = Math.max(x1, Math.min(mw, bx + B))
        y1 = Math.max(y1, Math.min(mh, by + B))
      }
    }
  if (x1 < 0) return null
  return padArea([x0 / scale, y0 / scale, x1 / scale, y1 / scale], 16, frameW, frameH)
}

function padArea([x0, y0, x1, y1], pad, W, H) {
  const left = Math.max(0, Math.floor(x0 - pad))
  const top = Math.max(0, Math.floor(y0 - pad))
  let w = Math.min(W - left, Math.ceil(x1 + pad) - left)
  let h = Math.min(H - top, Math.ceil(y1 + pad) - top)
  w -= w % 2
  h -= h % 2
  return [w, h, left, top]
}

const union = (a, b) => {
  const x0 = Math.min(a[2], b[2])
  const y0 = Math.min(a[3], b[3])
  return [Math.max(a[2] + a[0], b[2] + b[0]) - x0, Math.max(a[3] + a[1], b[3] + b[1]) - y0, x0, y0]
}
const overlaps = (a, b) => a[2] < b[2] + b[0] && b[2] < a[2] + a[0] && a[3] < b[3] + b[1] && b[3] < a[3] + a[1]

/** The first frame in grey, levelled (2nd–98th percentile to 0–80) so dark UIs still show. */
function backdrop(first, mw, mh, half = false) {
  const w = half ? Math.max(1, mw >> 1) : mw
  const h = half ? Math.max(1, mh >> 1) : mh
  const g = new Float32Array(w * h)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let s = 0
      let c = 0
      for (let dy = 0; dy < (half ? 2 : 1); dy++)
        for (let dx = 0; dx < (half ? 2 : 1); dx++) {
          const i = (((half ? 2 * y : y) + dy) * mw + (half ? 2 * x : x) + dx) * 3
          s += 0.299 * first[i] + 0.587 * first[i + 1] + 0.114 * first[i + 2]
          c++
        }
      g[y * w + x] = s / c
    }
  const sorted = Float32Array.from(g).sort()
  const p2 = sorted[Math.floor(sorted.length * 0.02)]
  const p98 = sorted[Math.floor(sorted.length * 0.98)]
  const span = Math.max(8, p98 - p2)
  const out = new Uint8Array(w * h)
  for (let p = 0; p < g.length; p++) out[p] = Math.max(0, Math.min(80, ((g[p] - p2) / span) * 80))
  return out
}

/** Change painted over a grey backdrop: dark red (a little) → orange → yellow → white (a lot). */
function heatPicture(values, grey, w, h, floor, full, curve = 1) {
  const out = Buffer.alloc(w * h * 3)
  for (let p = 0, i = 0; p < w * h; p++, i += 3) {
    const g = grey[p]
    const r = values[p]
    if (r <= floor) {
      out[i] = out[i + 1] = out[i + 2] = g
      continue
    }
    const t = Math.min(1, (r - floor) / (full - floor)) ** curve
    const a = 0.45 + 0.55 * t
    const cr = 255 * Math.min(1, 0.5 + 1.5 * t)
    const cg = 255 * Math.max(0, Math.min(1, (t - 0.2) * 1.6))
    const cb = 255 * Math.max(0, (t - 0.7) * 3.3)
    out[i] = g * (1 - a) + cr * a
    out[i + 1] = g * (1 - a) + cg * a
    out[i + 2] = g * (1 - a) + cb * a
  }
  return out
}

/** The change map as an RGB picture: changes over 8 levels over the first frame. */
export function changePicture(range, first, mw, mh) {
  return heatPicture(range, backdrop(first, mw, mh), mw, mh, 8, 160)
}

/** The brightened change map: changes of FAINT_FLOOR+ levels, at half the map's size. */
export function faintPicture(r, mw, mh) {
  return heatPicture(r.faint, backdrop(r.first, mw, mh, true), r.fw, r.fh, FAINT_FLOOR, FAINT_FULL, 0.5)
}

const MAP_NOTE = "Left: each pixel's change across the stretch over 8 levels, over its first frame (levelled): dark red a little, yellow/white a lot; faint red on edges is compression flicker, a trail is the pointer."
const FAINT_NOTE = `Right, brightened: each 2×2 block's brightness change from ${FAINT_FLOOR} levels (full colour at ${FAINT_FULL}), so a dark layer shifting by a few levels shows; speckle on edges and text is compression noise.`

// ---------- Boost ----------

/**
 * One fixed boost for a view, from the area's brightness over a sample of its frames.
 * gain: maps the 1st–99th percentile onto 0–230. dark: the area is mostly dark (range
 * under 30 levels, or half of it within 24 levels of the darkest); darkBoost lifts the
 * dark part (bright parts clip to white: they show on the normal sheets).
 */
export async function autoBoost(files, area) {
  const sample = files.filter((_, i) => i % Math.max(1, Math.floor(files.length / 12)) === 0).slice(0, 12)
  const hist = new Array(256).fill(0)
  for (const f of sample) {
    const buf = await sharp(f).removeAlpha().extract({ width: area[0], height: area[1], left: area[2], top: area[3] }).greyscale().raw().toBuffer()
    for (const v of buf) hist[v]++
  }
  const total = hist.reduce((a, b) => a + b, 0)
  const pct = (q) => {
    let acc = 0
    for (let v = 0; v < 256; v++) if ((acc += hist[v]) >= q * total) return v
    return 255
  }
  const bg = pct(0.01)
  const top = pct(0.99)
  const mid = pct(0.5)
  const p90 = pct(0.9)
  const half = (x) => Math.max(1, Math.min(16, Math.round(2 * x) / 2))
  const gain = half(230 / Math.max(1, top - bg))
  const range = top - bg
  const dark = range < 30 || mid - bg < 24 || mid < 48
  // Lifts the area's 90th percentile to about 200: details a few levels above the
  // background come up by ×gain, while most surfaces stay below white.
  const darkBoost = range < 30 ? { bg, gain } : { bg, gain: Math.max(2, half(200 / Math.max(1, p90 - bg))) }
  return { bg, gain, range, mid, dark, darkBoost }
}

export function parseBoost(s) {
  if (!s || s === "none") return null
  if (s === "auto") return "auto"
  const [bg, gain] = s.split(":").map(Number)
  return { bg, gain }
}

// ---------- The frames of a reference ----------

function resolveMedia(input, mediaArg) {
  const root = [input, path.join("reference", input)].map((p) => path.resolve(p)).find((p) => existsSync(path.join(p, "frames")))
  if (!root) throw new Error(`No frames for "${input}": run npm run frames:ref -- ${input} first (reference/<folder>/frames/media-N/).`)
  const media = readdirSync(path.join(root, "frames")).filter((d) => /^media-\d+$/.test(d)).map((d) => Number(d.slice(6))).sort((a, b) => a - b)
  if (media.length === 0) throw new Error(`reference/${path.basename(root)}/frames has no media-N folders: run npm run frames:ref first.`)
  const pick = mediaArg ? Number(mediaArg) : media.length === 1 ? media[0] : null
  if (pick == null) throw new Error(`reference/${path.basename(root)} has frames for ${media.map((m) => `media-${m}`).join(", ")}: pick one with --media N.`)
  if (!media.includes(pick)) throw new Error(`No frames/media-${pick} in reference/${path.basename(root)}.`)
  const framesDir = path.join(root, "frames", `media-${pick}`)
  return { root, media: pick, framesDir, sheetsDir: path.join(root, "sheets", `media-${pick}`) }
}

async function clipInfo(framesDir) {
  const record = readRecord(framesDir)
  if (!record) throw new Error(`${framesDir} has no frames.json: make the frames with npm run frames:ref.`)
  const frames = listFrames(framesDir)
  if (!frames.length) throw new Error(`${framesDir} has no frames: make them with npm run frames:ref.`)
  const rate = record.rate
  const pad = Number(record.pattern?.match(/%0(\d+)d/)?.[1] ?? 4)
  const repeats = new Set(record.repeatFrames ?? [])
  const time = (n) => (record.numbering === "window" ? record.windowStart ?? 0 : 0) + (n - 1) / rate
  const label = (n) => `${frameLabel(n, pad)} ${time(n).toFixed(3)}s${repeats.has(n) ? " rep" : ""}`
  // The frames' own size wins over the record (older records gave a rotated video's coded size).
  const meta = await sharp(frames[0].file).metadata()
  if (meta.width !== record.width || meta.height !== record.height)
    console.warn(`Note: frames.json says ${record.width}×${record.height} but the frames are ${meta.width}×${meta.height} (a rotated video, recorded by an older frames:ref?): using the frames' size. Remake them with npm run frames:ref to fix the record.`)
  const W = meta.width
  const H = meta.height
  const id = { rate, frames: frames.length, firstFrame: frames[0].n, lastFrame: frames.at(-1).n, size: [W, H] }
  return { record, frames, rate, pad, repeats, time, label, W, H, id, index: new Map(frames.map((f) => [f.n, f.file])) }
}

/** What differs between the frames a saved file was made from and the frames now, or null. */
function framesChanged(saved, clip) {
  const diffs = []
  const id = clip.id
  if (saved.rate != null && saved.rate !== id.rate) diffs.push(`rate ${saved.rate} → ${id.rate} fps`)
  if (saved.frames != null && saved.frames !== id.frames) diffs.push(`${saved.frames} → ${id.frames} frames`)
  if (saved.firstFrame != null && (saved.firstFrame !== id.firstFrame || saved.lastFrame !== id.lastFrame))
    diffs.push(`${frameLabel(saved.firstFrame, clip.pad)}–${frameLabel(saved.lastFrame, clip.pad)} → ${frameLabel(id.firstFrame, clip.pad)}–${frameLabel(id.lastFrame, clip.pad)}`)
  if (saved.size && saved.size.join() !== id.size.join()) diffs.push(`size ${saved.size.join("×")} → ${id.size.join("×")}`)
  return diffs.length ? diffs.join(", ") : null
}

// ---------- Rendering a view ----------

/** Pages of labelled tiles for a list of frame numbers. Returns the files written. */
async function renderFrames({ clip, numbers, area, tileW, tileH, cols, rows, nearest, boost, title, detail, outBase }) {
  // Each tile sits in a slot at least as wide as its label, so labels never overlap.
  const slot = Math.max(tileW, ...numbers.map((n) => textW(clip.label(n))))
  cols = Math.max(1, Math.min(cols, Math.floor((MAX_W - PAD) / (slot + PAD))))
  const probeHeader = makeHeader(`${title} · page 99/99`, detail, PAD + cols * (slot + PAD))
  rows = Math.max(1, Math.min(rows, Math.floor((MAX_H - probeHeader.h - PAD) / (tileH + LABEL_H + PAD))))
  const perPage = cols * rows
  const pages = Math.max(1, Math.ceil(numbers.length / perPage))
  const written = []
  for (let p = 0; p < pages; p++) {
    const list = numbers.slice(p * perPage, (p + 1) * perPage)
    const hdr = makeHeader(`${title}${pages > 1 ? ` · page ${p + 1}/${pages}` : ""}`, detail, PAD + Math.min(cols, list.length) * (slot + PAD))
    const bufs = await pool(list, 8, (n) => tile(clip.index.get(n), area, tileW, tileH, { nearest, boost }))
    const items = []
    const texts = [...hdr.texts]
    list.forEach((n, k) => {
      const sx = PAD + (k % cols) * (slot + PAD)
      const y = hdr.h + Math.floor(k / cols) * (tileH + LABEL_H + PAD)
      items.push({ buf: bufs[k], w: tileW, h: tileH, x: sx + Math.floor((slot - tileW) / 2), y })
      texts.push({ x: sx + 2, y: y + tileH + 13, text: clip.label(n), fill: clip.repeats.has(n) ? "#ff8a80" : "#e8e8e8" })
    })
    const out = `${outBase}-p${String(p + 1).padStart(2, "0")}.png`
    await compose({ width: hdr.width, height: hdr.h + Math.ceil(list.length / cols) * (tileH + LABEL_H + PAD) + PAD, items, texts, out })
    written.push({ file: out, page: p + 1, of: pages, frames: `${frameLabel(list[0], clip.pad)}–${frameLabel(list.at(-1), clip.pad)}` })
  }
  return written
}

/** Close-up tiles: whole-step zoom (at least MIN_TILE wide where it fits), else shrunk to fit. */
function closeupGrid(area, zoomWanted, rowsPerTile = 1) {
  const availH = MAX_H - HEADER_RESERVE - 2 * PAD
  const fits = (z) => area[0] * z + 2 * PAD <= MAX_W && rowsPerTile * (area[1] * z + LABEL_H) <= availH
  const asked = Math.max(1, Math.floor(zoomWanted))
  let zoom = Math.max(asked, Math.ceil(MIN_TILE / area[0]))
  while (zoom > 1 && !fits(zoom)) zoom--
  let tileW = area[0] * zoom
  let tileH = area[1] * zoom
  let nearest = true
  if (!fits(1)) {
    // Even 1:1 is too big: shrink (smoothly) to fit, and say so.
    const s = Math.min((MAX_W - 2 * PAD) / area[0], (availH / rowsPerTile - LABEL_H) / area[1])
    tileW = Math.floor(area[0] * s)
    tileH = Math.floor(area[1] * s)
    zoom = s
    nearest = false
  }
  const cols = Math.max(1, Math.floor((MAX_W - PAD) / (Math.max(tileW, MIN_TILE) + PAD)))
  const rows = Math.max(1, Math.floor((MAX_H - HEADER_RESERVE - PAD) / (rowsPerTile * (tileH + LABEL_H) + PAD)))
  return { zoom, asked, tileW, tileH, nearest, cols, rows, perPage: cols * rows }
}

const zoomText = (g) =>
  Number.isInteger(g.zoom) ? `×${g.zoom}, no smoothing${g.zoom > g.asked ? ` (raised from ×${g.asked} so tiles are at least ${MIN_TILE} px wide)` : ""}` : `shrunk to ${g.zoom.toFixed(2)}× to fit`

async function renderView(clip, view, outDir) {
  const numbers = viewNumbers(view).filter((n) => clip.index.has(n))
  if (numbers.length === 0) return []
  if (view.kind === "closeup") {
    const g = closeupGrid(view.area, view.zoom)
    return renderFrames({
      clip, numbers, area: view.area, ...g, boost: view.boost,
      title: `${view.title ?? view.name} · close-up · ${frameLabel(numbers[0], clip.pad)}–${frameLabel(numbers.at(-1), clip.pad)}${view.step > 1 ? ` every ${view.step}` : ""}`,
      detail: `area ${areaText(view.area)} (clip px) · ${zoomText(g)} · ${boostText(view.boost)} · ${clip.rate} fps`,
      outBase: path.join(outDir, "closeups", view.name),
    })
  }
  const g = gridFor(view.area)
  return renderFrames({
    clip, numbers, area: view.area, ...g, boost: view.boost,
    title: view.title,
    detail: `${view.detail ? `${view.detail} · ` : ""}area ${areaText(view.area)} (clip px) · ${scaleText(g, view.area)} · ${boostText(view.boost)}`,
    outBase: path.join(outDir, view.name),
  })
}

export const viewNumbers = (v) => {
  if (v.list) return v.list
  const out = []
  for (let n = v.first; n <= v.last; n += v.step ?? 1) out.push(n)
  return out
}

// ---------- Stretches ----------

async function analyse(clip, noise) {
  const S = Math.min(1, 320 / Math.max(clip.W, clip.H))
  const aw = Math.max(8, Math.round(clip.W * S))
  const ah = Math.max(8, Math.round(clip.H * S))
  const N = aw * ah
  const grey = await pool(clip.frames, 8, ({ file }) => sharp(file).removeAlpha().resize(aw, ah, { fit: "fill" }).greyscale().raw().toBuffer())
  const count = (a, b) => {
    let c = 0
    for (let i = 0; i < N; i++) if (Math.abs(a[i] - b[i]) > noise) c++
    return c
  }
  // Change against the frame before, and across a short window (catches slow moves that
  // change too little per frame to count).
  const L = Math.max(2, Math.round(clip.rate / 12))
  const n = grey.length
  const step = new Float64Array(n)
  const span = new Float64Array(n)
  for (let i = 0; i < n; i++) {
    step[i] = i ? count(grey[i], grey[i - 1]) / N : 0
    span[i] = count(grey[Math.min(n - 1, i + L)], grey[Math.max(0, i - L)]) / N
  }
  return { step, span, L }
}

function suggest(clip, act, moveMin) {
  const n = clip.frames.length
  const rate = clip.rate
  const moving = Array.from({ length: n }, (_, i) => Math.max(act.step[i], act.span[i]) > moveMin)
  const runs = []
  for (let i = 0; i < n; i++) {
    if (runs.length && runs.at(-1).moving === moving[i]) runs.at(-1).end = i
    else runs.push({ moving: moving[i], start: i, end: i })
  }
  // Quiet gaps under 0.25 s inside movement are part of it; moves of 1–2 frames are flicker.
  const merge = (list) => {
    const out = []
    for (const r of list) {
      if (out.length && out.at(-1).moving === r.moving) out.at(-1).end = r.end
      else out.push({ ...r })
    }
    return out
  }
  let list = merge(runs.map((r, k) => (!r.moving && k > 0 && k < runs.length - 1 && r.end - r.start + 1 < 0.25 * rate ? { ...r, moving: true } : r)))
  list = merge(list.map((r) => (r.moving && r.end - r.start + 1 <= 2 ? { ...r, moving: false } : r)))
  // Long moves split where movement is lowest, so each stretch is about one beat (2 s max).
  // The later parts are marked as continuing the move, so batches overlap across them.
  const maxLen = Math.round(2 * rate)
  const smooth = (i) => {
    let s = 0
    let c = 0
    for (let k = Math.max(0, i - 3); k <= Math.min(n - 1, i + 3); k++) {
      s += Math.max(act.step[k], act.span[k])
      c++
    }
    return s / c
  }
  const split = (r) => {
    if (!r.moving || r.end - r.start + 1 <= maxLen) return [r]
    const len = r.end - r.start + 1
    let best = r.start + Math.floor(len / 2)
    for (let i = r.start + Math.floor(len * 0.2); i <= r.start + Math.floor(len * 0.8); i++) if (smooth(i) < smooth(best)) best = i
    return [...split({ ...r, end: best - 1 }), ...split({ ...r, start: best, cont: true })]
  }
  list = list.flatMap(split)
  // A stretch of 1–2 frames (usually the clip's first or last) joins its neighbour.
  for (let k = 0; k < list.length && list.length > 1; k++) {
    if (list[k].end - list[k].start + 1 > 2) continue
    const into = k > 0 ? k - 1 : k + 1
    list[into] = { moving: list[into].moving, cont: list[into].cont, start: Math.min(list[into].start, list[k].start), end: Math.max(list[into].end, list[k].end) }
    list.splice(k, 1)
    k--
  }
  const id = (k) => `s${String(k + 1).padStart(2, "0")}`
  return list.map((r, k) => ({
    id: id(k),
    first: clip.frames[r.start].n,
    last: clip.frames[r.end].n,
    kind: r.moving ? "moving" : "quiet",
    ...(r.cont && k > 0 && list[k - 1].moving ? { continues: id(k - 1) } : {}),
  }))
}

/** Checks an edited list: errors stop the run, warnings are reported. */
function checkStretches(list, clip) {
  const errors = []
  const warnings = []
  const ids = new Set()
  const span = `${frameLabel(clip.id.firstFrame, clip.pad)}–${frameLabel(clip.id.lastFrame, clip.pad)}`
  for (const [k, s] of list.entries()) {
    const name = s.id ?? `#${k + 1}`
    if (typeof s.id !== "string" || !/^[a-z0-9_-]+$/i.test(s.id)) errors.push(`${name}: "id" must be a short label (letters, digits, - or _), used in file names`)
    else if (ids.has(s.id)) errors.push(`${name}: the id is used twice (each stretch's sheets are named by it)`)
    ids.add(s.id)
    for (const key of ["first", "last"]) {
      if (!Number.isInteger(s[key])) errors.push(`${name}: "${key}" must be a frame number`)
      else if (!clip.index.has(s[key])) errors.push(`${name}: ${key} ${s[key]} isn't a frame in this folder (${span})`)
    }
    if (Number.isInteger(s.first) && Number.isInteger(s.last) && s.first > s.last) errors.push(`${name}: first (${s.first}) is after last (${s.last})`)
    if (!["moving", "quiet"].includes(s.kind)) errors.push(`${name}: "kind" must be "moving" or "quiet"`)
    if (s.area != null) {
      const a = s.area
      if (!Array.isArray(a) || a.length !== 4 || a.some((v) => !Number.isInteger(v) || v < 0) || a[0] < 2 || a[1] < 2 || a[2] + a[0] > clip.W || a[3] + a[1] > clip.H)
        errors.push(`${name}: "area" must be [w, h, x, y] in whole clip px, inside the ${clip.W}×${clip.H} frame`)
    }
  }
  if (errors.length) return { errors, warnings }
  const sorted = [...list].sort((a, b) => a.first - b.first)
  const idx = clip.frames.map((f) => f.n)
  const pos = (n) => idx.indexOf(n)
  if (pos(sorted[0].first) > 0) warnings.push(`${frameLabel(idx[0], clip.pad)}–${frameLabel(idx[pos(sorted[0].first) - 1], clip.pad)} (before ${sorted[0].id}) are in no stretch: only the overview shows them`)
  for (let k = 1; k < sorted.length; k++) {
    const a = sorted[k - 1]
    const b = sorted[k]
    if (b.first <= a.last) warnings.push(`${a.id} (${frameLabel(a.first, clip.pad)}–${frameLabel(a.last, clip.pad)}) and ${b.id} (${frameLabel(b.first, clip.pad)}–${frameLabel(b.last, clip.pad)}) overlap by ${pos(Math.min(a.last, b.last)) - pos(b.first) + 1} frames`)
    else if (pos(b.first) > pos(a.last) + 1) warnings.push(`${frameLabel(idx[pos(a.last) + 1], clip.pad)}–${frameLabel(idx[pos(b.first) - 1], clip.pad)} (between ${a.id} and ${b.id}) are in no stretch: only the overview shows them`)
  }
  const lastCovered = Math.max(...sorted.map((s) => pos(s.last)))
  if (lastCovered < idx.length - 1) warnings.push(`${frameLabel(idx[lastCovered + 1], clip.pad)}–${frameLabel(idx.at(-1), clip.pad)} (after the last stretch) are in no stretch: only the overview shows them`)
  return { errors, warnings }
}

function measure(clip, act, s) {
  const idx = clip.frames.map((f) => f.n)
  const i0 = idx.indexOf(s.first)
  const i1 = idx.indexOf(s.last)
  let peak = 0
  let sum = 0
  for (let i = i0; i <= i1; i++) {
    const a = Math.max(act.step[i], act.span[i])
    peak = Math.max(peak, a)
    sum += a
  }
  return { peak: +(peak * 100).toFixed(2), mean: +((sum / Math.max(1, i1 - i0 + 1)) * 100).toFixed(2) }
}

// ---------- Batches ----------

/**
 * Packs groups of sheets (a stretch's sheets are one group) into batches of about `size`.
 * A group too big for one batch is split evenly, each part after the first starting with
 * the page before it (a one-page overlap). A group that continues the move of the group
 * ending the batch before (g.continues) starts with that group's last page too.
 */
export function batchSheets(groups, size) {
  const batches = []
  let current = []
  let lastGroup = null
  const flush = () => {
    if (current.length) batches.push(current)
    current = []
  }
  const lastPage = (g) => g.sheets.filter((s) => (s.kind === "stretch" || s.kind === "pair-stretch") && !/-boost/.test(s.view ?? s.file ?? "")).at(-1) ?? g.sheets.at(-1)
  for (const g of groups) {
    const continuing = lastGroup && g.continues && g.continues === lastGroup.key
    if (g.sheets.length > size) {
      flush()
      const parts = Math.ceil(g.sheets.length / size)
      const each = Math.ceil(g.sheets.length / parts)
      for (let i = 0; i < g.sheets.length; i += each) {
        const part = g.sheets.slice(i, i + each)
        if (i > 0) part.unshift({ ...g.sheets[i - 1], overlap: true })
        else if (continuing) part.unshift({ ...lastPage(lastGroup), overlap: true })
        batches.push(part)
      }
    } else {
      if (current.length + g.sheets.length > size) {
        flush()
        if (continuing) current.push({ ...lastPage(lastGroup), overlap: true })
      }
      current.push(...g.sheets)
    }
    lastGroup = g
  }
  flush()
  return batches.map((sheets, k) => ({ batch: k + 1, sheets }))
}

function writeIndex(dir, sheets, size, extra = {}) {
  const context = sheets.filter((s) => s.context).map((s) => s.file)
  const groups = []
  for (const s of sheets.filter((x) => !x.context)) {
    const key = s.stretch ?? s.group
    if (groups.length && groups.at(-1).key === key) groups.at(-1).sheets.push(s)
    else groups.push({ key, continues: s.continues ?? null, sheets: [s] })
  }
  const batches = batchSheets(groups, size).map((b) => ({
    batch: b.batch,
    covers: [...new Set(b.sheets.filter((s) => !s.overlap).map((s) => s.group))].join(", "),
    sheets: b.sheets.map((s) => s.file),
    ...(b.sheets.some((s) => s.overlap) ? { overlap: b.sheets.filter((s) => s.overlap).map((s) => s.file) } : {}),
    context,
  }))
  writeFileSync(
    path.join(dir, "sheets.json"),
    compactJson({
      made: new Date().toISOString(),
      ...extra,
      count: sheets.length,
      batchSize: size,
      howToUse: "Give each helper one batch: its 'sheets', plus every sheet in its 'context' (the whole-clip view). 'overlap' sheets repeat the page before, so a move split across batches is seen whole by both helpers.",
      sheets,
      batches,
    }) + "\n"
  )
  return batches
}

function printBatches(batches, dir) {
  const context = batches[0]?.context ?? []
  console.log(`  ${batches.length} batches (sheets.json)${context.length ? `, each with ${context.length} context sheet(s) (${context.slice(0, 2).join(", ")}${context.length > 2 ? " …" : ""})` : ""}:`)
  for (const b of batches) console.log(`    batch ${b.batch} (${b.sheets.length}${b.overlap ? `, ${b.overlap.length} overlap` : ""}): ${b.covers}`)
  console.log(`  Paths are relative to ${path.relative(process.cwd(), dir)}`)
}

// ---------- Main ----------

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isMain) await main().catch((e) => {
  console.error(e.message ?? e)
  process.exit(1)
})

async function main() {
  const args = process.argv.slice(2)
  const VALUE = new Set(["--media", "--area", "--batch", "--noise", "--move", "--boost-step", "--frames", "--step", "--zoom", "--boost", "--name", "--piece", "--piece-first", "--views", "--out"])
  const opt = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback)
  const [input] = args.filter((a, i) => !a.startsWith("--") && !VALUE.has(args[i - 1]))
  if (!input) {
    console.error(`Usage: npm run frames:sheets -- <reference folder> [--media N] [--area w:h:x:y] [--batch 8] [--resuggest]
       npm run frames:sheets -- <folder> --closeup --frames a-b --area w:h:x:y [--zoom 3] [--boost none|auto|bg:gain] [--name label]
       npm run frames:sheets -- <folder> --piece <piece frames dir> [--piece-first 1] [--views all|a,b] [--out dir]
       npm run frames:sheets -- <folder> --batches`)
    process.exit(1)
  }
  const m = resolveMedia(input, opt("--media"))
  const clip = await clipInfo(m.framesDir)
  const batchSize = Number(opt("--batch", 8))
  mkdirSync(m.sheetsDir, { recursive: true })
  const viewsFile = path.join(m.sheetsDir, "views.json")
  const views = existsSync(viewsFile) ? JSON.parse(readFileSync(viewsFile, "utf8")) : { views: [] }
  const viewsStale = existsSync(viewsFile) ? framesChanged(views, clip) : null
  const saveViews = () =>
    writeFileSync(viewsFile, compactJson({ clip: path.relative(process.cwd(), m.framesDir).replaceAll("\\", "/"), ...clip.id, note: "Areas are [w, h, x, y] in full-size clip px. Re-make any of these on the piece's frames with --piece.", views: views.views }) + "\n")
  const sheetsFile = path.join(m.sheetsDir, "sheets.json")
  let oldSheets = existsSync(sheetsFile) ? JSON.parse(readFileSync(sheetsFile, "utf8")).sheets : []
  const rel = (f) => path.relative(m.sheetsDir, f).replaceAll("\\", "/")
  const repoRel = (f) => path.relative(process.cwd(), f).replaceAll("\\", "/")
  const t0 = Date.now()
  const staleViews = `views.json was made from other frames than the ones in ${repoRel(m.framesDir)} now (${viewsStale})`

  if (args.includes("--batches")) {
    const index = JSON.parse(readFileSync(sheetsFile, "utf8"))
    printBatches(index.batches, m.sheetsDir)
    return
  }

  if (args.includes("--piece")) {
    if (viewsStale) fail(`${staleViews}: its frame numbers no longer mean the same moments. Remake the sheets first (npm run frames:sheets -- ${input}${opt("--media") ? ` --media ${m.media}` : ""}), then check the piece.`)
    return pieceMode(m, clip, views.views, { opt, args, batchSize })
  }

  if (args.includes("--closeup")) {
    if (viewsStale) fail(`${staleViews}. Remake the standard set first (npm run frames:sheets -- ${input}${opt("--media") ? ` --media ${m.media}` : ""}: it drops the old close-ups and says so), then make close-ups again.`)
    const [a, b = a] = (opt("--frames") ?? fail("--closeup needs --frames a-b")).split("-").map(Number)
    const area = parseArea(opt("--area") ?? fail("--closeup needs --area w:h:x:y (clip px)"))
    if (area.length !== 4 || area.some((v) => !Number.isFinite(v) || v < 0) || area[0] < 1 || area[1] < 1 || area[2] + area[0] > clip.W || area[3] + area[1] > clip.H)
      fail(`--area ${opt("--area")} isn't inside the ${clip.W}×${clip.H} frame (w:h:x:y, clip px).`)
    const step = Number(opt("--step", 1))
    const files = viewNumbers({ first: a, last: b, step }).map((n) => clip.index.get(n)).filter(Boolean)
    if (!files.length) fail(`No frames ${a}–${b} in ${m.framesDir}`)
    let boost = parseBoost(opt("--boost"))
    const measured = await autoBoost(files, area)
    if (boost === "auto") boost = { bg: measured.bg, gain: measured.gain }
    const name = opt("--name", `closeup-${frameLabel(a, clip.pad)}-${frameLabel(b, clip.pad)}-${area.join("x")}`).replace(/[^a-z0-9-]+/gi, "-")
    const made = [{ name, kind: "closeup", first: a, last: b, step, area, zoom: Number(opt("--zoom", 3)), boost }]
    // A dark area gets a boosted copy too, unless a boost was chosen.
    if (!args.includes("--boost") && measured.range < 30) made.push({ ...made[0], name: `${name}-boost`, boost: { bg: measured.bg, gain: measured.gain } })
    mkdirSync(path.join(m.sheetsDir, "closeups"), { recursive: true })
    const entries = []
    for (const v of made) {
      for (const f of readdirSync(path.join(m.sheetsDir, "closeups")).filter((f) => f.startsWith(`${v.name}-p`) || f === `${v.name}.png`)) rmSync(path.join(m.sheetsDir, "closeups", f))
      const written = await renderView(clip, v, m.sheetsDir)
      views.views = [...views.views.filter((x) => x.name !== v.name), v]
      for (const w of written) entries.push({ file: rel(w.file), group: `close-up ${name}`, view: v.name, kind: "closeup", page: w.page, of: w.of, frames: w.frames })
      console.log(`frames:sheets → close-up ${v.name}: ${written.length} sheet(s), ${boostText(v.boost)}${v === made[1] ? " (automatic: the area's brightness range is only " + measured.range + " levels)" : ""}`)
    }
    saveViews()
    const names = new Set(made.map((v) => v.name))
    const sheets = [...oldSheets.filter((s) => !names.has(s.view)), ...entries]
    printBatches(writeIndex(m.sheetsDir, sheets, batchSize, { clip: repoRel(m.framesDir) }), m.sheetsDir)
    return
  }

  // ----- The standard set -----
  const noise = Number(opt("--noise", 10))
  const moveMin = Number(opt("--move", 0.0015))
  const boostStep = Math.max(1, Math.round(Number(opt("--boost-step", Math.round(clip.rate / 15)))))
  const act = await analyse(clip, noise)
  const stretchesFile = path.join(m.sheetsDir, "stretches.json")
  const previousFile = path.join(m.sheetsDir, "stretches.previous.json")
  const suggested = suggest(clip, act, moveMin)
  const strip = (s) => ({ id: s.id, first: s.first, last: s.last, kind: s.kind })
  let existing = existsSync(stretchesFile) ? JSON.parse(readFileSync(stretchesFile, "utf8")) : null
  let why = `${suggested.length} suggested stretches`
  if (existing) {
    const stale = framesChanged(existing, clip)
    const edited = JSON.stringify((existing.stretches ?? []).map(strip)) !== JSON.stringify((existing.suggested ?? []).map(strip))
    if (args.includes("--resuggest")) {
      copyFileSync(stretchesFile, previousFile)
      console.log(`--resuggest: stretches.json replaced by fresh suggestions; the old list is in ${repoRel(previousFile)}.`)
      existing = null
    } else if (!existing.confirmed) {
      if (edited) {
        copyFileSync(stretchesFile, previousFile)
        console.warn(`Note: stretches.json had edits but "confirmed" was false, so it was re-suggested (an unconfirmed list is always the tool's own). Your edits are in ${repoRel(previousFile)}: copy them back and set "confirmed": true to use them.`)
      }
      if (stale) console.log(`stretches.json was made from other frames (${stale}): re-suggested for the frames now.`)
      existing = null
    } else if (stale) {
      fail(
        `stretches.json was confirmed for other frames than the ones in ${repoRel(m.framesDir)} now (${stale}), so its frame numbers no longer mean the same moments. Nothing was changed.\n` +
          `  Either remake the frames as they were, or run again with --resuggest (the confirmed list is kept in stretches.previous.json) and confirm the new list.`
      )
    } else why = "the confirmed stretches in stretches.json"
  }
  const chosen = (existing?.stretches ?? suggested.map((s) => ({ ...s }))).map((s) => ({ ...s })).sort((a, b) => a.first - b.first)
  const check = checkStretches(chosen, clip)
  if (check.errors.length) fail(`stretches.json has problems, so nothing was made:\n  - ${check.errors.join("\n  - ")}\nFix them (or run with --resuggest), then run again.`)
  console.log(`frames:sheets → ${repoRel(m.sheetsDir)}: ${clip.frames.length} frames, ${why}`)
  for (const w of check.warnings) console.warn(`  Check: ${w}`)

  // Close-ups made for other frames are dropped (their numbers mean other moments now).
  if (viewsStale) {
    const old = views.views.filter((v) => v.kind === "closeup")
    if (old.length) {
      copyFileSync(viewsFile, path.join(m.sheetsDir, "views.previous.json"))
      for (const s of oldSheets.filter((x) => x.kind === "closeup")) rmSync(path.join(m.sheetsDir, s.file), { force: true })
      console.warn(`  ${staleViews}: dropped its ${old.length} close-up(s) (${old.map((v) => v.name).join(", ")}) and their sheets; the old list is in views.previous.json. Make them again if they're still needed.`)
    }
    views.views = []
    oldSheets = []
  }

  // Clear the last standard set (close-ups stay).
  for (const s of oldSheets.filter((x) => x.kind !== "closeup")) rmSync(path.join(m.sheetsDir, s.file), { force: true })
  for (const f of readdirSync(m.sheetsDir)) if (/^(timeline|overview-p\d+|s\d+.*)\.png$/.test(f)) rmSync(path.join(m.sheetsDir, f))

  // Change maps (and each stretch's measured area).
  const MS = Math.min(1, 1000 / Math.max(clip.W, clip.H))
  const mw = Math.round(clip.W * MS)
  const mh = Math.round(clip.H * MS)
  const sheets = []
  const maps = []
  for (const s of chosen) {
    const files = viewNumbers(s).map((n) => clip.index.get(n)).filter(Boolean)
    const r = await changeRange(files, mw, mh)
    s.changeArea = changeBox(r.range, mw, mh, MS, clip.W, clip.H)
    // Where anything changed by FAINT_BOX levels or more (the brightened map's blocks).
    s.faintArea = changeBox(Uint8Array.from(r.faint, (v) => Math.min(255, Math.round(v * 10))), r.fw, r.fh, (MS * r.fw) / mw, clip.W, clip.H, FAINT_BOX * 10)
    Object.assign(s,{ from: +clip.time(s.first).toFixed(3), to: +clip.time(s.last).toFixed(3) }, { activity: measure(clip, act, s) })
    maps.push({ s, files, r })
  }

  // The overview's area (the piece's area): everything that changes, unless that's most of the frame.
  const boxes = chosen.filter((s) => s.kind === "moving" && s.changeArea).map((s) => s.changeArea)
  let overviewArea = opt("--area") ? parseArea(opt("--area")) : [clip.W, clip.H, 0, 0]
  if (!opt("--area") && boxes.length) {
    const x0 = Math.min(...boxes.map((b) => b[2]))
    const y0 = Math.min(...boxes.map((b) => b[3]))
    const x1 = Math.max(...boxes.map((b) => b[2] + b[0]))
    const y1 = Math.max(...boxes.map((b) => b[3] + b[1]))
    if ((x1 - x0) * (y1 - y0) < 0.7 * clip.W * clip.H) overviewArea = padArea([x0, y0, x1, y1], 0, clip.W, clip.H)
  }

  // Each stretch's area, whether it gets every frame, and its boost. A moving stretch's
  // sheets are cropped to what changed in it; a quiet one's to the overview's area,
  // widened to take in any faint change (FAINT_BOX+ levels) touching it. A quiet stretch
  // gets every frame when something changed inside the piece's area: the pointer (> 40
  // levels) or a faint change (the rest and hover stretches). A mostly dark area gets
  // boosted copies.
  const stretchSheets = []
  for (const { s, files, r } of maps) {
    const touches = (a) => Boolean(a && overlaps(a, overviewArea))
    const quietArea = touches(s.faintArea) ? union(overviewArea, s.faintArea) : overviewArea
    const area = s.area ?? (s.kind === "moving" ? s.changeArea : quietArea) ?? [clip.W, clip.H, 0, 0]
    if (s.kind === "quiet" && typeof s.everyFrame !== "boolean") s.everyFrame = touches(s.changeArea) || touches(s.faintArea)
    const b = await autoBoost(files, area)
    s.boost = b.dark ? b.darkBoost : null
    const mapFile = path.join(m.sheetsDir, `${s.id}-change.png`)
    const areaWhy = s.area ? "set in stretches.json" : s.kind === "moving" ? (s.changeArea ? "what changed by > 40 levels, +16 px" : "whole frame") : area.join() === overviewArea.join() ? "the overview's area" : "the overview's area, widened to the faint change"
    await renderChangeMap({ clip, s, r, mw, mh, MS, area, areaWhy, files, boost: s.boost, out: mapFile })
    stretchSheets.push({ s, area, mapFile })
  }

  // Timeline.
  const timelineFile = path.join(m.sheetsDir, "timeline.png")
  await renderTimeline({ clip, act, stretches: chosen, moveMin, area: overviewArea, out: timelineFile })
  sheets.push({ file: rel(timelineFile), group: "timeline + overview", kind: "timeline", context: true })

  // Overview pages.
  const step = Math.max(1, Math.round(clip.rate / 4))
  const overview = { name: "overview", kind: "overview", first: clip.frames[0].n, last: clip.frames.at(-1).n, step, area: overviewArea, boost: null, title: `Overview · every ${step} frames (${(clip.rate / step).toFixed(1)} fps)`, detail: `${path.basename(m.root)} media-${m.media}` }
  const g = gridFor(overviewArea)
  const written = await renderFrames({
    clip, numbers: viewNumbers(overview), area: overviewArea, ...g, boost: null, title: overview.title,
    detail: `${overview.detail} · area ${areaText(overviewArea)} (clip px) · ${scaleText(g, overviewArea)} · ${clip.frames.length} frames at ${clip.rate} fps`,
    outBase: path.join(m.sheetsDir, "overview"),
  })
  for (const w of written) sheets.push({ file: rel(w.file), group: "timeline + overview", kind: "overview", view: "overview", page: w.page, of: w.of, frames: w.frames, context: true })
  const newViews = [overview]

  // Each stretch: its change map, then every frame if something moved (and boosted
  // copies if its area is mostly dark).
  for (const { s, area, mapFile } of stretchSheets) {
    const span = `${frameLabel(s.first, clip.pad)}–${frameLabel(s.last, clip.pad)}`
    const group = `${s.id} ${span} ${s.kind}${s.kind === "quiet" && s.everyFrame ? " (every frame)" : ""}`
    const base = { group, stretch: s.id, ...(s.continues ? { continues: s.continues } : {}) }
    sheets.push({ file: rel(mapFile), ...base, kind: "change", view: `${s.id}-change`, frames: span })
    newViews.push({ name: `${s.id}-change`, kind: "change", stretch: s.id, first: s.first, last: s.last, area, boost: null })
    if (s.kind !== "moving" && !s.everyFrame) continue
    const what = s.kind === "moving" ? "every frame" : "every frame (quiet: the pointer or a faint change in the piece's area)"
    const copies = [{ name: s.id, boost: null, step: 1, label: what }]
    // Boosted copies: every frame for a quiet stretch (where faint changes were missed
    // before), about 15 fps for a moving one (--boost-step n to change; 1 = every frame).
    const bstep = s.kind === "moving" ? boostStep : 1
    if (s.boost) copies.push({ name: `${s.id}-boost`, boost: s.boost, step: bstep, label: `${bstep > 1 ? `every ${bstep} frames` : what}, boosted (the area is mostly dark)` })
    for (const c of copies) {
      const view = { name: c.name, kind: "stretch", stretch: s.id, first: s.first, last: s.last, step: c.step, area, boost: c.boost, title: `Stretch ${s.id.replace(/^s/, "")} · ${span} · ${s.from.toFixed(3)}–${s.to.toFixed(3)} s · ${c.label}`, detail: `${s.last - s.first + 1} frames at ${clip.rate} fps${c.step > 1 ? `, shown every ${c.step} (${(clip.rate / c.step).toFixed(1)} fps)` : ""}` }
      newViews.push(view)
      for (const w of await renderView(clip, view, m.sheetsDir)) sheets.push({ file: rel(w.file), ...base, kind: "stretch", view: c.name, page: w.page, of: w.of, frames: w.frames })
    }
  }

  // Close-ups made earlier stay listed at the end.
  for (const old of oldSheets.filter((x) => x.kind === "closeup")) if (existsSync(path.join(m.sheetsDir, old.file))) sheets.push(old)
  views.views = [...newViews, ...views.views.filter((v) => v.kind === "closeup")]
  saveViews()

  writeFileSync(
    stretchesFile,
    compactJson({
      clip: repoRel(m.framesDir),
      ...clip.id,
      confirmed: existing?.confirmed ?? false,
      howFound: `Frames shrunk to ${Math.round(clip.W * Math.min(1, 320 / Math.max(clip.W, clip.H)))} px wide in grey; a pixel counts as changed above ${noise} levels (--noise, above compression flicker). A frame is moving when more than ${(moveMin * 100).toFixed(2)}% of pixels (--move) changed since the frame before, or across ±${act.L} frames (catches slow moves). Quiet gaps under 0.25 s join the movement around them, moves of 1–2 frames count as flicker, and moves over 2 s are split where movement is lowest ("continues" marks the later parts). A pointer alone usually stays under the threshold (quiet), so check every change map, and its brightened half for faint changes. "changeArea" is the box around pixels that changed by more than 40 levels (+16 px); "faintArea" the box around 2×2 blocks that changed by ${FAINT_BOX} levels or more; "area", if you set it, overrides both. A quiet stretch is cropped to the piece's area (the overview's), widened to its faintArea where that touches it, and gets every frame ("everyFrame") when its changeArea or faintArea touches the piece's area. "boost" is the brightening used for a mostly dark area's copies. activity: peak and mean % of pixels changing.`,
      howToEdit: "Edit 'stretches' (first, last, kind 'moving' or 'quiet', optional area [w, h, x, y], everyFrame true/false for a quiet one); ids are labels used in file names. Keep them in order without gaps or overlaps (the run reports any). Set confirmed to true, then run npm run frames:sheets again to remake the sheets from your list; an unconfirmed list is re-suggested every run. 'suggested' is the tool's own list, refreshed every run.",
      ...(check.warnings.length ? { checks: check.warnings } : {}),
      stretches: chosen.map((s) => ({
        ...strip(s),
        ...(s.area ? { area: s.area } : {}),
        ...(s.kind === "quiet" ? { everyFrame: s.everyFrame } : {}),
        ...(s.continues ? { continues: s.continues } : {}),
        from: s.from,
        to: s.to,
        changeArea: s.changeArea,
        faintArea: s.faintArea,
        boost: s.boost,
        activity: s.activity,
        ...(s.note ? { note: s.note } : {}),
      })),
      suggested: suggested.map((s) => ({ ...strip(s), ...(s.continues ? { continues: s.continues } : {}) })),
    }) + "\n"
  )

  const batches = writeIndex(m.sheetsDir, sheets, batchSize, { clip: repoRel(m.framesDir) })
  const moving = chosen.filter((s) => s.kind === "moving").length
  const quietEvery = chosen.filter((s) => s.kind === "quiet" && s.everyFrame).length
  const boosted = chosen.filter((s) => s.boost && (s.kind === "moving" || s.everyFrame)).length
  console.log(
    `  ${chosen.length} stretches (${moving} moving, ${chosen.length - moving} quiet, ${quietEvery} of them with every frame) · ${sheets.length} sheets: timeline, ${written.length} overview page(s), ${chosen.length} change maps, ${sheets.filter((s) => s.kind === "stretch" && !/-boost$/.test(s.view)).length} full-rate pages, ${sheets.filter((s) => s.kind === "stretch" && /-boost$/.test(s.view)).length} boosted pages (${boosted} dark stretches) · ${((Date.now() - t0) / 1000).toFixed(1)} s`
  )
  printBatches(batches, m.sheetsDir)
}

function fail(message) {
  throw new Error(message)
}

// ---------- The change map sheet ----------

async function renderChangeMap({ clip, s, r, mw, mh, MS, area, areaWhy, files, boost, out }) {
  // Two maps on top (as recorded, and brightened), scaled to fit; first, middle and last
  // frames of the stretch underneath (and boosted copies when the area is mostly dark).
  const mid = Math.floor((files.length - 1) / 2)
  const trio = [files[0], files[mid], files.at(-1)]
  const trioNums = [s.first, viewNumbers(s)[mid], s.last]
  const trioLabels = trioNums.map((n, i) => `${["first", "middle", "last"][i]} · ${clip.label(n)}`)
  let tW = Math.min(Math.floor((MAX_W - 4 * PAD) / 3), Math.round((380 * area[0]) / area[1]), area[0])
  let tH = Math.round((tW * area[1]) / area[0])
  let tz = null
  if (area[0] < MIN_TILE) {
    // A narrow area: enlarge in whole steps (to at least MIN_TILE wide where 380 px tall allows).
    tz = Math.max(1, Math.min(Math.ceil(MIN_TILE / area[0]), Math.floor(380 / area[1])))
    tW = area[0] * tz
    tH = area[1] * tz
  }
  const slot = Math.max(tW, ...trioLabels.map((l) => textW(`${l}${boost ? " · boosted" : ""}`)))
  const trioRows = boost ? 2 : 1
  const trioH = trioRows * (tH + LABEL_H + PAD)
  const title = `Change map · stretch ${s.id.replace(/^s/, "")} · ${frameLabel(s.first, clip.pad)}–${frameLabel(s.last, clip.pad)} · ${clip.time(s.first).toFixed(3)}–${clip.time(s.last).toFixed(3)} s · ${s.kind}`
  const probe = makeHeader(title, `${MAP_NOTE} ${FAINT_NOTE}`, MAX_W)
  // The caption over the frames, wrapped to the page.
  const same = s.changeArea && s.changeArea.join() === area.join()
  const changed = s.changeArea ? (same ? "" : ` · dashed orange: what changed by > 40 levels, ${areaText(s.changeArea)}`) : " · nothing changed by > 40 levels"
  const faintBox = s.faintArea && s.faintArea.join() !== area.join() ? ` · dashed pink (right): what changed by ${FAINT_BOX}+ levels, ${areaText(s.faintArea)}` : ""
  const tiles = tz ? ` (×${tz}, no smoothing)` : ""
  const caption = `Cyan box: ${areaText(area)} (clip px), ${areaWhy ?? (s.area ? "set in stretches.json" : "the overview's area")}${changed}${faintBox}. First, middle and last frames, cropped to the cyan box${tiles}${boost ? `; under them ${boostText(boost)}` : ""}:`
  const capLines = wrap(caption, 12, false, MAX_W - 2 * PAD)
  const capH = 6 + 16 * capLines.length
  const room = MAX_H - probe.h - LABEL_H - capH - trioH - 2 * PAD
  const k = Math.min(1, (MAX_W - 3 * PAD) / 2 / mw, room / mh) // only ever shrink the maps
  const dw = Math.max(2, Math.round(mw * k))
  const dh = Math.max(2, Math.round(mh * k))
  const [normal, faint] = await Promise.all([
    sharp(changePicture(r.range, r.first, mw, mh), { raw: { width: mw, height: mh, channels: 3 } }).resize(dw, dh, { fit: "fill" }).raw().toBuffer(),
    sharp(faintPicture(r, mw, mh), { raw: { width: r.fw, height: r.fh, channels: 3 } }).resize(dw, dh, { fit: "fill" }).raw().toBuffer(),
  ])
  const hdr = makeHeader(title, `${MAP_NOTE} ${FAINT_NOTE}`, Math.max(3 * PAD + 2 * dw, 4 * PAD + 3 * slot))
  const width = hdr.width
  const my = hdr.h
  const ty = my + dh + LABEL_H + capH
  const height = ty + trioH + PAD
  const toMap = (v) => (v * MS * dw) / mw
  const items = [
    { buf: normal, w: dw, h: dh, x: PAD, y: my },
    { buf: faint, w: dw, h: dh, x: 2 * PAD + dw, y: my },
  ]
  const texts = [
    ...hdr.texts,
    { x: PAD + 2, y: my + dh + 13, text: "change over 8 levels", size: 11 },
    { x: 2 * PAD + dw + 2, y: my + dh + 13, text: `brightened: ${FAINT_FLOOR}+ levels (2×2 blocks), full colour at ${FAINT_FULL}`, size: 11, fill: "#ffcc80" },
  ]
  const rows = [{ boost: null, y: ty }]
  if (boost) rows.push({ boost, y: ty + tH + LABEL_H + PAD })
  for (const row of rows) {
    const bufs = await pool(trio, 3, (f) => tile(f, area, tW, tH, { nearest: Boolean(tz), boost: row.boost }))
    trio.forEach((_, i) => {
      const sx = PAD + i * (slot + PAD)
      items.push({ buf: bufs[i], w: tW, h: tH, x: sx + Math.floor((slot - tW) / 2), y: row.y })
      texts.push({ x: sx + 2, y: row.y + tH + 13, text: `${trioLabels[i]}${row.boost ? " · boosted" : ""}`, fill: clip.repeats.has(trioNums[i]) ? "#ff8a80" : row.boost ? "#ffcc80" : "#e8e8e8" })
    })
  }
  const box = (a, x0, stroke, dash) => ({ x: x0 + toMap(a[2]), y: my + toMap(a[3]), w: toMap(a[0]), h: toMap(a[1]), stroke, sw: 2, dash })
  capLines.forEach((line, i) => texts.push({ x: PAD, y: my + dh + LABEL_H + 12 + 16 * i, text: line, mono: false, size: 12 }))
  const rects = []
  for (const x0 of [PAD, 2 * PAD + dw]) {
    rects.push(box(area, x0, "#00e5ff"))
    if (s.changeArea && !same) rects.push(box(s.changeArea, x0, "#ffab40", "6 4"))
  }
  if (faintBox) rects.push(box(s.faintArea, 2 * PAD + dw, "#ff80ab", "3 3"))
  await compose({ width, height, items, texts, rects, out })
}

// ---------- The timeline ----------

async function renderTimeline({ clip, act, stretches, moveMin, area, out }) {
  const width = MAX_W
  const inner = width - 2 * PAD - 60
  const x0 = PAD + 60
  const n = clip.frames.length
  const xOf = (i) => x0 + (i / n) * inner
  const hdr = makeHeader(
    `Timeline · ${clip.frames.length} frames · ${clip.time(clip.frames[0].n).toFixed(2)}–${clip.time(clip.frames.at(-1).n).toFixed(2)} s at ${clip.rate} fps`,
    `Bars: % of pixels changing per frame (grey: since the frame before; blue: across ±${act.L} frames, catches slow moves); dashed line: the "moving" threshold (${(moveMin * 100).toFixed(2)}%). Shaded: stretches (green moving, grey quiet). Red ticks: repeats.`,
    width
  )
  // Thumbnails across the top.
  const count = 10
  const thW = Math.floor((width - 2 * PAD - (count - 1) * PAD) / count)
  const thH = Math.min(180, Math.round((thW * area[1]) / area[0]))
  const thWfit = Math.max(2, Math.round((thH * area[0]) / area[1]))
  const picks = Array.from({ length: count }, (_, k) => clip.frames[Math.round((k * (n - 1)) / (count - 1))].n)
  const thumbs = await pool(picks, 5, (num) => tile(clip.index.get(num), area, thWfit, thH))
  const gy = hdr.h + thH + LABEL_H + 20
  const gh = 220
  const height = gy + gh + 70
  const items = []
  const texts = [...hdr.texts]
  picks.forEach((num, k) => {
    const x = PAD + k * (thW + PAD) + Math.floor((thW - thWfit) / 2)
    items.push({ buf: thumbs[k], w: thWfit, h: thH, x, y: hdr.h })
    texts.push({ x: PAD + k * (thW + PAD), y: hdr.h + thH + 13, text: clip.label(num), size: 11 })
  })
  // Log scale: 0.01% at the bottom to 50% at the top.
  const yOf = (a) => gy + gh - (Math.max(0, Math.log10(Math.max(a, 1e-4) / 1e-4)) / Math.log10(0.5 / 1e-4)) * gh
  let svg = ""
  const idx = clip.frames.map((f) => f.n)
  stretches.forEach((s, k) => {
    const a = xOf(idx.indexOf(s.first))
    const b = xOf(idx.indexOf(s.last) + 1)
    svg += `<rect x="${a}" y="${gy}" width="${Math.max(1, b - a)}" height="${gh}" fill="${s.kind === "moving" ? (k % 2 ? "#1f4d2c" : "#2a6339") : k % 2 ? "#3a3a3a" : "#444"}"/>`
    if (b - a > 14) svg += `<text x="${(a + b) / 2}" y="${gy + 14}" font-family="Consolas, monospace" font-size="11" fill="#fff" text-anchor="middle">${esc(s.id.replace(/^s/, ""))}</text>`
  })
  // One bar per pixel column (the highest value in it).
  const cols = Math.ceil(inner)
  for (const [series, colour] of [[act.span, "#5aa9ff"], [act.step, "#d0d0d0"]]) {
    for (let c = 0; c < cols; c++) {
      const i0 = Math.floor((c / cols) * n)
      const i1 = Math.max(i0 + 1, Math.floor(((c + 1) / cols) * n))
      let v = 0
      for (let i = i0; i < i1; i++) v = Math.max(v, series[i])
      if (v <= 1e-4) continue
      const y = yOf(v)
      svg += `<rect x="${x0 + c}" y="${y.toFixed(1)}" width="1" height="${(gy + gh - y).toFixed(1)}" fill="${colour}" opacity="${colour === "#5aa9ff" ? 0.55 : 0.95}"/>`
    }
  }
  const ty = yOf(moveMin)
  svg += `<line x1="${x0}" x2="${x0 + inner}" y1="${ty}" y2="${ty}" stroke="#ffd54f" stroke-dasharray="4 3"/>`
  for (const [a, t] of [[0.5, "50%"], [0.05, "5%"], [0.005, "0.5%"], [0.0005, "0.05%"]]) texts.push({ x: PAD, y: yOf(a) + 4, text: t, size: 10, fill: "#aaa" })
  // Repeats and second ticks.
  for (const r of clip.repeats) {
    const i = idx.indexOf(r)
    if (i >= 0) svg += `<rect x="${xOf(i)}" y="${gy + gh + 2}" width="1" height="6" fill="#ff5252"/>`
  }
  const t0 = clip.time(clip.frames[0].n)
  const t1 = clip.time(clip.frames.at(-1).n)
  const tick = t1 - t0 > 40 ? 5 : t1 - t0 > 12 ? 2 : t1 - t0 > 4 ? 1 : 0.25
  for (let t = Math.ceil(t0 / tick) * tick; t <= t1 + 1e-9; t += tick) {
    const x = x0 + ((t - t0) / (t1 - t0 + 1 / clip.rate)) * inner
    const fnum = Math.round(t * clip.rate) + 1
    svg += `<line x1="${x}" x2="${x}" y1="${gy + gh + 10}" y2="${gy + gh + 18}" stroke="#ddd"/>`
    texts.push({ x, y: gy + gh + 32, text: `${+t.toFixed(2)}s`, size: 11, anchor: "middle" })
    texts.push({ x, y: gy + gh + 46, text: frameLabel(fnum, clip.pad), size: 10, anchor: "middle", fill: "#aaa" })
  }
  await compose({ width, height, items, texts, svg, out })
}

// ---------- The piece's frames, view for view ----------

async function pieceMode(m, clip, views, { opt, batchSize }) {
  const pieceDir = path.resolve(opt("--piece"))
  const piece = frameIndex(pieceDir)
  if (!piece.size) fail(`No frames (f001.png …) in ${pieceDir}`)
  const firstClip = Number(opt("--piece-first", 1))
  const toPiece = (n) => n - firstClip + 1
  const outDir = path.resolve(opt("--out", path.join(pieceDir, "sheets")))
  mkdirSync(outDir, { recursive: true })
  const wanted = opt("--views", "all")
  const chosen = wanted === "all" ? views : wanted.split(",").map((name) => views.find((v) => v.name === name) ?? fail(`No view "${name}" in views.json`))
  const sample = await sharp([...piece.values()][0]).metadata()
  if (sample.width !== clip.W || sample.height !== clip.H) console.warn(`Note: the piece's frames are ${sample.width}×${sample.height}, the clip's ${clip.W}×${clip.H}: piece frames are scaled to the clip's size before cropping. Capture at the clip's pixels (viewport × scale) for a true comparison.`)
  const sheets = []
  for (const v of chosen) {
    const inClip = viewNumbers(v).filter((n) => clip.index.has(n))
    const numbers = inClip.filter((n) => piece.has(toPiece(n)))
    if (!numbers.length) {
      console.log(`  ${v.name}: skipped (the piece has no frames for ${frameLabel(v.first ?? v.list?.[0], clip.pad)}–${frameLabel(v.last ?? v.list?.at(-1), clip.pad)}; piece frame 1 = clip frame ${firstClip})`)
      continue
    }
    const files = await pairView({ clip, v, numbers, piece, toPiece, outDir, firstClip })
    // A stretch's change map and pages stay in one batch (older views.json: by name).
    const key = v.stretch ?? (v.kind === "closeup" ? `close-up ${v.name.replace(/-boost$/, "")}` : v.name.match(/^(s\d+)(-change|-boost)?$/)?.[1] ?? v.name)
    for (const w of files) sheets.push({ file: path.relative(outDir, w.file).replaceAll("\\", "/"), group: key, stretch: key, view: v.name, kind: `pair-${v.kind}`, page: w.page, of: w.of, frames: w.frames, ...(v.kind === "overview" ? { context: true } : {}) })
    const partly = numbers.length < inClip.length ? ` (only ${numbers.length} of its ${inClip.length} frames: the piece's frames cover clip frames ${firstClip}–${firstClip + Math.max(...piece.keys()) - 1})` : ""
    console.log(`  ${v.name}: ${files.length} sheet(s)${partly}`)
  }
  const batches = writeIndex(outDir, sheets, batchSize, { clip: path.relative(process.cwd(), m.framesDir).replaceAll("\\", "/"), piece: path.relative(process.cwd(), pieceDir).replaceAll("\\", "/"), pieceFirst: firstClip })
  console.log(`frames:sheets --piece → ${path.relative(process.cwd(), outDir)}: ${sheets.length} sheets`)
  printBatches(batches, outDir)
}

/** Clip over piece over difference, column by column, for one saved view. */
export async function pairRows({ refFiles, pieceFiles, labels, area, tileW, tileH, cols, nearest = false, boost = null, diff = true, frameSize = null, title, detail, out, maxH = MAX_H }) {
  const rowsPerBand = diff ? 3 : 2
  // Each column is at least as wide as its labels, so they never overlap.
  const slot = labels ? Math.max(tileW, ...labels.flatMap(([a, b]) => [textW(`clip ${a}`, 11), textW(`piece ${b}`, 11)])) : tileW
  if (Number.isFinite(maxH)) cols = Math.max(1, Math.min(cols, Math.floor((MAX_W - PAD) / (slot + PAD))))
  const probe = title ? makeHeader(`${title} · page 99/99`, detail, PAD + cols * (slot + PAD)) : { h: 0 }
  // Pages stay within maxH: tiles too tall for one band are shrunk to fit.
  const room = maxH - probe.h - PAD
  if (rowsPerBand * (tileH + LABEL_H) + PAD > room) {
    const h = Math.max(4, Math.floor((room - PAD) / rowsPerBand) - LABEL_H)
    tileW = Math.max(4, Math.round((tileW * h) / tileH))
    tileH = h
    nearest = false
  }
  const bandH = rowsPerBand * (tileH + LABEL_H) + PAD
  const bandsPerPage = Math.max(1, Math.min(1e6, Math.floor(room / bandH)))
  const perPage = cols * bandsPerPage
  const pages = Math.ceil(refFiles.length / perPage)
  const written = []
  for (let p = 0; p < pages; p++) {
    const range = [p * perPage, Math.min(refFiles.length, (p + 1) * perPage)]
    const count = range[1] - range[0]
    const bands = Math.ceil(count / cols)
    const contentW = PAD + Math.min(cols, count) * (slot + PAD)
    const hdr = title ? makeHeader(`${title}${pages > 1 ? ` · page ${p + 1}/${pages}` : ""}`, detail, contentW) : { texts: [], h: 0, width: contentW }
    const height = hdr.h + bands * bandH + PAD
    const items = []
    const texts = [...hdr.texts]
    await pool(Array.from({ length: count }, (_, k) => range[0] + k), 6, async (i) => {
      const k = i - range[0]
      const sx = PAD + (k % cols) * (slot + PAD)
      const x = sx + Math.floor((slot - tileW) / 2)
      const y = hdr.h + Math.floor(k / cols) * bandH
      const a = await tile(refFiles[i], area, tileW, tileH, { nearest, boost })
      const b = await tile(pieceFiles[i], area, tileW, tileH, { nearest, boost, frameSize })
      items.push({ buf: a, w: tileW, h: tileH, x, y })
      items.push({ buf: b, w: tileW, h: tileH, x, y: y + tileH + LABEL_H })
      if (labels) {
        texts.push({ x: sx + 2, y: y + tileH + 13, text: `clip ${labels[i][0]}`, size: 11 })
        texts.push({ x: sx + 2, y: y + 2 * tileH + LABEL_H + 13, text: `piece ${labels[i][1]}`, size: 11, fill: "#9be7ff" })
      }
      if (diff) {
        const d = Buffer.alloc(a.length)
        for (let j = 0; j < a.length; j++) d[j] = Math.abs(a[j] - b[j])
        items.push({ buf: d, w: tileW, h: tileH, x, y: y + 2 * (tileH + LABEL_H) })
        if (labels) texts.push({ x: sx + 2, y: y + 3 * tileH + 2 * LABEL_H + 13, text: "difference", size: 11, fill: "#ffcc80" })
      }
    })
    const file = pages > 1 ? out.replace(/\.png$/, `-p${String(p + 1).padStart(2, "0")}.png`) : out
    await compose({ width: hdr.width, height, items, texts, out: file })
    written.push({ file, page: p + 1, of: pages, range })
  }
  return written
}

async function pairView({ clip, v, numbers, piece, toPiece, outDir, firstClip }) {
  const refFiles = numbers.map((n) => clip.index.get(n))
  const pieceFiles = numbers.map((n) => piece.get(toPiece(n)))
  const labels = numbers.map((n) => [clip.label(n), `f${String(toPiece(n)).padStart(3, "0")}`])
  const span = `${frameLabel(numbers[0], clip.pad)}–${frameLabel(numbers.at(-1), clip.pad)}`
  if (v.kind === "change") {
    // The clip's change maps beside the piece's, over the same frames and area: as
    // recorded on top, brightened underneath.
    const MS = Math.min(1, 700 / Math.max(clip.W, clip.H))
    const mw = Math.round(clip.W * MS)
    const mh = Math.round(clip.H * MS)
    const a = await changeRange(refFiles, mw, mh)
    const b = await changeRange(pieceFiles, mw, mh)
    const title = `Change map, clip vs piece · ${span}`
    const detail = `Same frames, same colours. Top: change over 8 levels (dark red a little, yellow/white a lot). Bottom, brightened: each 2×2 block's change from ${FAINT_FLOOR} levels, full colour at ${FAINT_FULL}. Piece frame 1 = clip frame ${firstClip}. Box: the view's area ${areaText(v.area)}.`
    const probe = makeHeader(title, detail, MAX_W)
    const k = Math.min(1, (MAX_W - 3 * PAD) / 2 / mw, (MAX_H - probe.h - 2 * LABEL_H - 3 * PAD) / (2 * mh))
    const dw = Math.round(mw * k)
    const dh = Math.round(mh * k)
    const shrink = (buf, w, h) => sharp(buf, { raw: { width: w, height: h, channels: 3 } }).resize(dw, dh, { fit: "fill" }).raw().toBuffer()
    const pics = await Promise.all([
      shrink(changePicture(a.range, a.first, mw, mh), mw, mh),
      shrink(changePicture(b.range, b.first, mw, mh), mw, mh),
      shrink(faintPicture(a, mw, mh), a.fw, a.fh),
      shrink(faintPicture(b, mw, mh), b.fw, b.fh),
    ])
    const hdr = makeHeader(title, detail, 3 * PAD + 2 * dw)
    const y2 = hdr.h + dh + LABEL_H + PAD
    const file = path.join(outDir, `${v.name}.png`)
    const box = (x, y) => ({ x: x + (v.area[2] * MS * dw) / mw, y: y + (v.area[3] * MS * dh) / mh, w: (v.area[0] * MS * dw) / mw, h: (v.area[1] * MS * dh) / mh, stroke: "#00e5ff", sw: 2 })
    const xs = [PAD, 2 * PAD + dw]
    await compose({
      width: hdr.width,
      height: y2 + dh + LABEL_H + PAD,
      items: [
        { buf: pics[0], w: dw, h: dh, x: xs[0], y: hdr.h },
        { buf: pics[1], w: dw, h: dh, x: xs[1], y: hdr.h },
        { buf: pics[2], w: dw, h: dh, x: xs[0], y: y2 },
        { buf: pics[3], w: dw, h: dh, x: xs[1], y: y2 },
      ],
      rects: [box(xs[0], hdr.h), box(xs[1], hdr.h), box(xs[0], y2), box(xs[1], y2)],
      texts: [
        ...hdr.texts,
        { x: xs[0] + 2, y: hdr.h + dh + 13, text: "clip" },
        { x: xs[1] + 2, y: hdr.h + dh + 13, text: "piece", fill: "#9be7ff" },
        { x: xs[0] + 2, y: y2 + dh + 13, text: "clip, brightened", fill: "#ffcc80" },
        { x: xs[1] + 2, y: y2 + dh + 13, text: "piece, brightened", fill: "#9be7ff" },
      ],
      out: file,
    })
    return [{ file, page: 1, of: 1, frames: span }]
  }
  let g
  if (v.kind === "closeup") {
    const c = closeupGrid(v.area, v.zoom, 3)
    g = { tileW: c.tileW, tileH: c.tileH, cols: c.cols, nearest: c.nearest, zoomNote: zoomText(c) }
  } else {
    const c = gridFor(v.area, { rowsPerTile: 3, minRows: 1 })
    g = { tileW: c.tileW, tileH: c.tileH, cols: c.cols, nearest: c.nearest, zoomNote: scaleText(c, v.area) }
  }
  const written = await pairRows({
    refFiles, pieceFiles, labels, area: v.area, ...g, boost: v.boost, frameSize: [clip.W, clip.H],
    title: `${v.name} · clip over piece over difference · ${span}`,
    detail: `area ${areaText(v.area)} (clip px) · ${g.zoomNote} · ${boostText(v.boost)} (same for both) · piece frame 1 = clip frame ${firstClip}`,
    out: path.join(outDir, `${v.name}.png`),
  })
  return written.map((w) => ({ ...w, frames: `${frameLabel(numbers[w.range[0]], clip.pad)}–${frameLabel(numbers[w.range[1] - 1], clip.pad)}` }))
}
