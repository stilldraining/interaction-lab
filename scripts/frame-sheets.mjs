// Frame sheets: what a thread looks at instead of the frames themselves. Made from the
// frames npm run frames:ref wrote (reference/<folder>/frames/media-N/), into
// reference/<folder>/sheets/media-N/ (out of git, like the frames; delete both after
// approval, keeping stretches.json and views.json).
//
// 1. The standard set (run it first):
//   npm run frames:sheets -- <reference folder> [--media N] [--area w:h:x:y] [--batch 8]
//        [--noise 10] [--move 0.0015] [--resuggest]
//   - timeline.png: the whole clip on one strip: thumbnails, how much changed in every
//     frame, second ticks, the suggested stretches shaded and numbered, repeats marked.
//   - overview-p01.png …: the whole clip at about 4 fps, 24–30 frames a page, cropped to
//     the area that changes (or --area).
//   - sNN-change.png: a change map for every stretch: every pixel's change across the
//     stretch (the pointer's path shows as a trail, compression flicker as faint edges),
//     the box the stretch's sheets are cropped to, and its first, middle and last frames.
//   - sNN-p1.png …: every frame of each stretch where something moved, cropped to what
//     changed, 24–30 a page.
//   - stretches.json: the suggested stretches. The thread confirms or edits them (change
//     first/last, merge, split, set "kind": "moving" to get full-rate sheets of a stretch
//     marked quiet, or "area": [w, h, x, y] to crop differently), sets "confirmed": true,
//     and runs this again: an existing list is used as it is (--resuggest replaces it).
//   - sheets.json: every sheet in reading order, grouped into batches of about --batch
//     sheets (a stretch's sheets stay together), so helpers can each take a batch.
//   - views.json: every view made (frames, area, zoom, boost), to make the same views of
//     the piece's captures later (--piece).
//
// 2. Close-ups (as many as needed, added to sheets.json and views.json):
//   npm run frames:sheets -- <folder> [--media N] --closeup --frames 373-391 --area w:h:x:y
//        [--step 1] [--zoom 3] [--boost none|auto|<bg>:<gain>] [--name label]
//   Enlarged in whole steps with no smoothing, so pixel edges and grids stay countable.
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
//   the clip's first. Written to <piece dir>/sheets/ (or --out) with its own sheets.json.
//
//   npm run frames:sheets -- <folder> [--media N] --batches   prints the batches again.
//
// Every frame is labelled under its tile (never over the picture) with its number and
// time from frames.json, and "rep" where the recorder dropped a frame and resampling
// repeated the one before. Every image stays within 1600 × 2000 px (larger ones are
// shrunk before a model sees them). Coordinates are always full-size clip pixels.

process.env.UV_THREADPOOL_SIZE ??= "8"

import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { frameIndex, frameLabel, listFrames, readRecord } from "./frame-files.mjs"

const { default: sharp } = await import("sharp")

export const MAX_W = 1600
export const MAX_H = 2000
const PAD = 6
const LABEL_H = 18
const HEADER_H = 46
const BG = { r: 48, g: 48, b: 48 }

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

/** Grid size for a page of tiles: 6 across, 4–5 rows (24–30 a page), within the limits. */
export function gridFor(area, { cols = 6, maxTileW = 256 } = {}) {
  const ratio = area[1] / area[0]
  let tileW = Math.min(maxTileW, Math.floor((MAX_W - PAD * (cols + 1)) / cols), area[0])
  let tileH = Math.round(tileW * ratio)
  let rows = Math.min(5, Math.floor((MAX_H - HEADER_H - PAD) / (tileH + LABEL_H + PAD)))
  if (rows < 4) {
    rows = 4
    tileH = Math.floor((MAX_H - HEADER_H - PAD) / rows) - LABEL_H - PAD
    tileW = Math.round(tileH / ratio)
  }
  return { cols, rows, tileW: Math.max(8, tileW), tileH: Math.max(8, Math.round(tileW * ratio)), perPage: cols * rows }
}

const pageSize = (cols, rows, tileW, tileH, rowsPerTile = 1) => ({
  width: PAD + cols * (tileW + PAD),
  height: HEADER_H + rows * (rowsPerTile * (tileH + LABEL_H) + PAD) + PAD,
})

const header = (title, detail) => [
  { x: PAD, y: 18, text: title, size: 14, bold: true, mono: false, fill: "#ffffff" },
  { x: PAD, y: 37, text: detail, size: 12, mono: false, fill: "#c8c8c8" },
]

// ---------- Change maps ----------

/** Every pixel's range (max − min over R, G, B) across a list of frames, at map size. */
export async function changeRange(files, mw, mh) {
  const n = mw * mh * 3
  const lo = new Uint8Array(n).fill(255)
  const hi = new Uint8Array(n)
  let first = null
  await pool(files, 8, async (file, k) => {
    const buf = await sharp(file).removeAlpha().resize(mw, mh, { fit: "fill" }).raw().toBuffer()
    if (k === 0) first = buf
    for (let i = 0; i < n; i++) {
      const v = buf[i]
      if (v < lo[i]) lo[i] = v
      if (v > hi[i]) hi[i] = v
    }
  })
  const range = new Uint8Array(mw * mh)
  for (let p = 0, i = 0; p < range.length; p++, i += 3) range[p] = Math.max(hi[i] - lo[i], hi[i + 1] - lo[i + 1], hi[i + 2] - lo[i + 2])
  return { range, first }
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

/** The change map as an RGB picture: the first frame dimmed, change painted over it. */
export function changePicture(range, first, mw, mh) {
  const out = Buffer.alloc(mw * mh * 3)
  for (let p = 0, i = 0; p < mw * mh; p++, i += 3) {
    const grey = 0.3 * (0.299 * first[i] + 0.587 * first[i + 1] + 0.114 * first[i + 2])
    const r = range[p]
    if (r <= 8) {
      out[i] = out[i + 1] = out[i + 2] = grey
      continue
    }
    // Dark red (a little) → orange → yellow → white (a lot).
    const t = Math.min(1, r / 160)
    const a = 0.45 + 0.55 * t
    const cr = 255 * Math.min(1, 0.5 + 1.5 * t)
    const cg = 255 * Math.max(0, Math.min(1, (t - 0.2) * 1.6))
    const cb = 255 * Math.max(0, (t - 0.7) * 3.3)
    out[i] = grey * (1 - a) + cr * a
    out[i + 1] = grey * (1 - a) + cg * a
    out[i + 2] = grey * (1 - a) + cb * a
  }
  return out
}

// ---------- Boost ----------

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
  const gain = Math.max(1, Math.min(16, Math.round((2 * 230) / Math.max(1, top - bg)) / 2))
  return { bg, gain, range: top - bg }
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

function clipInfo(framesDir) {
  const record = readRecord(framesDir)
  if (!record) throw new Error(`${framesDir} has no frames.json: make the frames with npm run frames:ref.`)
  const frames = listFrames(framesDir)
  const rate = record.rate
  const pad = Number(record.pattern?.match(/%0(\d+)d/)?.[1] ?? 4)
  const repeats = new Set(record.repeatFrames ?? [])
  const time = (n) => (record.numbering === "window" ? record.windowStart ?? 0 : 0) + (n - 1) / rate
  const label = (n) => `${frameLabel(n, pad)} ${time(n).toFixed(3)}s${repeats.has(n) ? " rep" : ""}`
  return { record, frames, rate, pad, repeats, time, label, W: record.width, H: record.height, index: new Map(frames.map((f) => [f.n, f.file])) }
}

// ---------- Rendering a view ----------

/** Pages of labelled tiles for a list of frame numbers. Returns the files written. */
async function renderFrames({ clip, numbers, area, tileW, tileH, cols, perPage, nearest, boost, title, detail, outBase }) {
  const pages = Math.max(1, Math.ceil(numbers.length / perPage))
  const written = []
  for (let p = 0; p < pages; p++) {
    const list = numbers.slice(p * perPage, (p + 1) * perPage)
    const rows = Math.ceil(list.length / cols)
    const { width, height } = pageSize(Math.min(cols, list.length), rows, tileW, tileH)
    const bufs = await pool(list, 8, (n) => tile(clip.index.get(n), area, tileW, tileH, { nearest, boost }))
    const items = []
    const texts = header(`${title}${pages > 1 ? ` · page ${p + 1}/${pages}` : ""}`, detail)
    list.forEach((n, k) => {
      const x = PAD + (k % cols) * (tileW + PAD)
      const y = HEADER_H + Math.floor(k / cols) * (tileH + LABEL_H + PAD)
      items.push({ buf: bufs[k], w: tileW, h: tileH, x, y })
      texts.push({ x: x + 2, y: y + tileH + 13, text: clip.label(n), fill: clip.repeats.has(n) ? "#ff8a80" : "#e8e8e8" })
    })
    const out = `${outBase}-p${String(p + 1).padStart(2, "0")}.png`
    await compose({ width, height, items, texts, out })
    written.push({ file: out, page: p + 1, of: pages, frames: `${frameLabel(list[0], clip.pad)}–${frameLabel(list.at(-1), clip.pad)}` })
  }
  return written
}

function closeupGrid(area, zoomWanted) {
  const fits = (z) => area[0] * z + 2 * PAD <= MAX_W && area[1] * z + HEADER_H + LABEL_H + 2 * PAD <= MAX_H
  let zoom = Math.max(1, Math.floor(zoomWanted))
  while (zoom > 1 && !fits(zoom)) zoom--
  let tileW = area[0] * zoom
  let tileH = area[1] * zoom
  let nearest = true
  if (!fits(1)) {
    // Even 1:1 is too big: shrink (smoothly) to fit, and say so.
    const s = Math.min((MAX_W - 2 * PAD) / area[0], (MAX_H - HEADER_H - LABEL_H - 2 * PAD) / area[1])
    tileW = Math.floor(area[0] * s)
    tileH = Math.floor(area[1] * s)
    zoom = s
    nearest = false
  }
  const cols = Math.max(1, Math.floor((MAX_W - PAD) / (tileW + PAD)))
  const rows = Math.max(1, Math.floor((MAX_H - HEADER_H - PAD) / (tileH + LABEL_H + PAD)))
  return { zoom, tileW, tileH, nearest, cols, rows, perPage: cols * rows }
}

const zoomText = (z) => (Number.isInteger(z) ? `×${z}, no smoothing` : `shrunk to ${z.toFixed(2)}× to fit`)

async function renderView(clip, view, outDir) {
  const numbers = viewNumbers(view).filter((n) => clip.index.has(n))
  if (numbers.length === 0) return []
  if (view.kind === "closeup") {
    const g = closeupGrid(view.area, view.zoom)
    return renderFrames({
      clip, numbers, area: view.area, ...g, boost: view.boost,
      title: `${view.title ?? view.name} · close-up · ${frameLabel(numbers[0], clip.pad)}–${frameLabel(numbers.at(-1), clip.pad)}${view.step > 1 ? ` every ${view.step}` : ""}`,
      detail: `area ${areaText(view.area)} (clip px) · ${zoomText(g.zoom)} · ${boostText(view.boost)} · ${clip.rate} fps`,
      outBase: path.join(outDir, "closeups", view.name),
    })
  }
  const g = gridFor(view.area)
  const scale = g.tileW / view.area[0]
  return renderFrames({
    clip, numbers, area: view.area, ...g, nearest: false, boost: view.boost,
    title: view.title,
    detail: `${view.detail ? `${view.detail} · ` : ""}area ${areaText(view.area)} (clip px) · tiles at ${scale.toFixed(2)}× · ${boostText(view.boost)}`,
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
    return [...split({ ...r, end: best - 1 }), ...split({ ...r, start: best })]
  }
  list = list.flatMap(split)
  // A stretch of 1–2 frames (usually the clip's first or last) joins its neighbour.
  for (let k = 0; k < list.length && list.length > 1; k++) {
    if (list[k].end - list[k].start + 1 > 2) continue
    const into = k > 0 ? k - 1 : k + 1
    list[into] = { moving: list[into].moving, start: Math.min(list[into].start, list[k].start), end: Math.max(list[into].end, list[k].end) }
    list.splice(k, 1)
    k--
  }
  return list.map((r, k) => ({
    id: `s${String(k + 1).padStart(2, "0")}`,
    first: clip.frames[r.start].n,
    last: clip.frames[r.end].n,
    kind: r.moving ? "moving" : "quiet",
  }))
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

/** Packs groups of sheets (a stretch's sheets are one group) into batches of about `size`. */
export function batchSheets(groups, size) {
  const batches = []
  let current = []
  const flush = () => {
    if (current.length) batches.push(current)
    current = []
  }
  for (const g of groups) {
    if (g.length > size) {
      flush()
      // Split evenly (9 sheets at 8 a batch: 5 + 4, not 8 + 1).
      const parts = Math.ceil(g.length / size)
      const each = Math.ceil(g.length / parts)
      for (let i = 0; i < g.length; i += each) batches.push(g.slice(i, i + each))
    } else {
      if (current.length + g.length > size) flush()
      current.push(...g)
    }
  }
  flush()
  return batches.map((sheets, k) => ({ batch: k + 1, sheets }))
}

function writeIndex(dir, sheets, size, extra = {}) {
  const groups = []
  for (const s of sheets) {
    if (groups.length && groups.at(-1)[0].group === s.group) groups.at(-1).push(s)
    else groups.push([s])
  }
  const batches = batchSheets(groups, size).map((b) => ({
    batch: b.batch,
    covers: [...new Set(b.sheets.map((s) => s.group))].join(", "),
    sheets: b.sheets.map((s) => s.file),
  }))
  writeFileSync(path.join(dir, "sheets.json"), compactJson({ made: new Date().toISOString(), ...extra, count: sheets.length, batchSize: size, sheets, batches }) + "\n")
  return batches
}

function printBatches(batches, dir) {
  console.log(`  ${batches.length} batches (sheets.json):`)
  for (const b of batches) console.log(`    batch ${b.batch} (${b.sheets.length}): ${b.covers}`)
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
  const VALUE = new Set(["--media", "--area", "--batch", "--noise", "--move", "--frames", "--step", "--zoom", "--boost", "--name", "--piece", "--piece-first", "--views", "--out"])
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
  const clip = clipInfo(m.framesDir)
  const batchSize = Number(opt("--batch", 8))
  mkdirSync(m.sheetsDir, { recursive: true })
  const viewsFile = path.join(m.sheetsDir, "views.json")
  const views = existsSync(viewsFile) ? JSON.parse(readFileSync(viewsFile, "utf8")) : { views: [] }
  const saveViews = () =>
    writeFileSync(viewsFile, compactJson({ clip: path.relative(process.cwd(), m.framesDir).replaceAll("\\", "/"), rate: clip.rate, size: [clip.W, clip.H], note: "Areas are [w, h, x, y] in full-size clip px. Re-make any of these on the piece's frames with --piece.", views: views.views }) + "\n")
  const sheetsFile = path.join(m.sheetsDir, "sheets.json")
  const oldSheets = existsSync(sheetsFile) ? JSON.parse(readFileSync(sheetsFile, "utf8")).sheets : []
  const rel = (f) => path.relative(m.sheetsDir, f).replaceAll("\\", "/")
  const repoRel = (f) => path.relative(process.cwd(), f).replaceAll("\\", "/")
  const t0 = Date.now()

  if (args.includes("--batches")) {
    const index = JSON.parse(readFileSync(sheetsFile, "utf8"))
    printBatches(index.batches, m.sheetsDir)
    return
  }

  if (args.includes("--piece")) return pieceMode(m, clip, views.views, { opt, args, batchSize })

  if (args.includes("--closeup")) {
    const [a, b = a] = (opt("--frames") ?? fail("--closeup needs --frames a-b")).split("-").map(Number)
    const area = parseArea(opt("--area") ?? fail("--closeup needs --area w:h:x:y (clip px)"))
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
      for (const w of written) entries.push({ file: rel(w.file), group: `close-up ${v.name}`, view: v.name, kind: "closeup", page: w.page, of: w.of, frames: w.frames })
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
  const act = await analyse(clip, noise)
  const stretchesFile = path.join(m.sheetsDir, "stretches.json")
  const suggested = suggest(clip, act, moveMin)
  const existing = existsSync(stretchesFile) && !args.includes("--resuggest") ? JSON.parse(readFileSync(stretchesFile, "utf8")) : null
  const chosen = existing?.stretches ?? suggested.map((s) => ({ ...s }))
  console.log(`frames:sheets → ${path.relative(process.cwd(), m.sheetsDir)}: ${clip.frames.length} frames, ${existing ? `the stretches in stretches.json (${existing.confirmed ? "confirmed" : "not yet confirmed"})` : `${suggested.length} suggested stretches`}`)

  // Clear the last standard set (close-ups stay).
  for (const f of readdirSync(m.sheetsDir)) if (/^(timeline|overview-p\d+|s\d+.*)\.png$/.test(f)) rmSync(path.join(m.sheetsDir, f))

  // Change maps (and each stretch's measured area).
  const MS = Math.min(1, 1000 / Math.max(clip.W, clip.H))
  const mw = Math.round(clip.W * MS)
  const mh = Math.round(clip.H * MS)
  const sheets = []
  const maps = []
  for (const s of chosen) {
    const files = viewNumbers(s).map((n) => clip.index.get(n)).filter(Boolean)
    const { range, first } = await changeRange(files, mw, mh)
    s.changeArea = changeBox(range, mw, mh, MS, clip.W, clip.H)
    Object.assign(s, { from: +clip.time(s.first).toFixed(3), to: +clip.time(s.last).toFixed(3) }, { activity: measure(clip, act, s) })
    maps.push({ s, files, range, first })
  }

  // The overview's area: everything that changes, unless that's most of the frame.
  const boxes = chosen.filter((s) => s.kind === "moving" && s.changeArea).map((s) => s.changeArea)
  let overviewArea = opt("--area") ? parseArea(opt("--area")) : [clip.W, clip.H, 0, 0]
  if (!opt("--area") && boxes.length) {
    const x0 = Math.min(...boxes.map((b) => b[2]))
    const y0 = Math.min(...boxes.map((b) => b[3]))
    const x1 = Math.max(...boxes.map((b) => b[2] + b[0]))
    const y1 = Math.max(...boxes.map((b) => b[3] + b[1]))
    if ((x1 - x0) * (y1 - y0) < 0.7 * clip.W * clip.H) overviewArea = padArea([x0, y0, x1, y1], 0, clip.W, clip.H)
  }

  // Change maps. A moving stretch's sheets are cropped to what changed in it; a quiet
  // one's frames to the overview's area (what changed there is usually just the pointer).
  const stretchSheets = []
  for (const { s, files, range, first } of maps) {
    const area = s.area ?? (s.kind === "moving" ? s.changeArea : overviewArea) ?? [clip.W, clip.H, 0, 0]
    const mapFile = path.join(m.sheetsDir, `${s.id}-change.png`)
    await renderChangeMap({ clip, s, range, first, mw, mh, MS, area, files, out: mapFile })
    stretchSheets.push({ s, area, mapFile })
  }

  // Timeline.
  const timelineFile = path.join(m.sheetsDir, "timeline.png")
  await renderTimeline({ clip, act, stretches: chosen, moveMin, area: overviewArea, out: timelineFile })
  sheets.push({ file: rel(timelineFile), group: "timeline + overview", kind: "timeline" })

  // Overview pages.
  const step = Math.max(1, Math.round(clip.rate / 4))
  const overview = { name: "overview", kind: "overview", first: clip.frames[0].n, last: clip.frames.at(-1).n, step, area: overviewArea, boost: null, title: `Overview · every ${step} frames (${(clip.rate / step).toFixed(1)} fps)`, detail: `${path.basename(m.root)} media-${m.media}` }
  const g = gridFor(overviewArea)
  const written = await renderFrames({
    clip, numbers: viewNumbers(overview), area: overviewArea, ...g, nearest: false, boost: null, title: overview.title,
    detail: `${overview.detail} · area ${areaText(overviewArea)} (clip px) · tiles at ${(g.tileW / overviewArea[0]).toFixed(2)}× · ${clip.frames.length} frames at ${clip.rate} fps`,
    outBase: path.join(m.sheetsDir, "overview"),
  })
  for (const w of written) sheets.push({ file: rel(w.file), group: "timeline + overview", kind: "overview", view: "overview", page: w.page, of: w.of, frames: w.frames })
  const newViews = [overview]

  // Each stretch: its change map, then every frame if something moved.
  for (const { s, area, mapFile } of stretchSheets) {
    const group = `${s.id} ${frameLabel(s.first, clip.pad)}–${frameLabel(s.last, clip.pad)} ${s.kind}`
    sheets.push({ file: rel(mapFile), group, kind: "change", view: `${s.id}-change`, stretch: s.id, frames: `${frameLabel(s.first, clip.pad)}–${frameLabel(s.last, clip.pad)}` })
    newViews.push({ name: `${s.id}-change`, kind: "change", first: s.first, last: s.last, area, boost: null })
    if (s.kind !== "moving") continue
    const view = { name: s.id, kind: "stretch", first: s.first, last: s.last, step: 1, area, boost: null, title: `Stretch ${s.id.slice(1)} · ${frameLabel(s.first, clip.pad)}–${frameLabel(s.last, clip.pad)} · ${s.from.toFixed(3)}–${s.to.toFixed(3)} s · every frame`, detail: `${s.last - s.first + 1} frames at ${clip.rate} fps` }
    newViews.push(view)
    for (const w of await renderView(clip, view, m.sheetsDir)) sheets.push({ file: rel(w.file), group, kind: "stretch", view: s.id, stretch: s.id, page: w.page, of: w.of, frames: w.frames })
  }

  // Close-ups made earlier stay listed at the end.
  for (const old of oldSheets.filter((x) => x.kind === "closeup")) if (existsSync(path.join(m.sheetsDir, old.file))) sheets.push(old)
  views.views = [...newViews, ...views.views.filter((v) => v.kind === "closeup")]
  saveViews()

  const strip = (s) => ({ id: s.id, first: s.first, last: s.last, kind: s.kind })
  writeFileSync(
    stretchesFile,
    compactJson({
      clip: repoRel(m.framesDir),
      rate: clip.rate,
      confirmed: existing?.confirmed ?? false,
      howFound: `Frames shrunk to ${Math.round(clip.W * Math.min(1, 320 / Math.max(clip.W, clip.H)))} px wide in grey; a pixel counts as changed above ${noise} levels (--noise, above compression flicker). A frame is moving when more than ${(moveMin * 100).toFixed(2)}% of pixels (--move) changed since the frame before, or across ±${act.L} frames (catches slow moves). Quiet gaps under 0.25 s join the movement around them, moves of 1–2 frames count as flicker, and moves over 2 s are split where movement is lowest. A pointer alone usually stays under the threshold (quiet), so check every change map. "changeArea" is the box around pixels that changed by more than 40 levels (+16 px); "area", if you set it, overrides it. activity: peak and mean % of pixels changing.`,
      howToEdit: "Edit 'stretches' (first, last, kind 'moving' or 'quiet', optional area [w, h, x, y]); ids are labels only. Set confirmed to true, then run npm run frames:sheets again to remake the sheets from your list. 'suggested' is the tool's own list, refreshed every run.",
      stretches: chosen.map((s) => ({ ...strip(s), ...(s.area ? { area: s.area } : {}), from: s.from, to: s.to, changeArea: s.changeArea, activity: s.activity, ...(s.note ? { note: s.note } : {}) })),
      suggested: suggested.map(strip),
    }) + "\n"
  )

  const batches = writeIndex(m.sheetsDir, sheets, batchSize, { clip: repoRel(m.framesDir) })
  const moving = chosen.filter((s) => s.kind === "moving").length
  console.log(`  ${chosen.length} stretches (${moving} moving, ${chosen.length - moving} quiet) · ${sheets.length} sheets: timeline, ${written.length} overview page(s), ${chosen.length} change maps, ${sheets.filter((s) => s.kind === "stretch").length} full-rate pages · ${((Date.now() - t0) / 1000).toFixed(1)} s`)
  printBatches(batches, m.sheetsDir)
}

function fail(message) {
  throw new Error(message)
}

// ---------- The change map sheet ----------

async function renderChangeMap({ clip, s, range, first, mw, mh, MS, area, files, out, title }) {
  // Map on top, scaled to fit; first, middle and last frames of the stretch underneath.
  const trio = [files[0], files[Math.floor((files.length - 1) / 2)], files.at(-1)]
  const trioNums = [s.first, viewNumbers(s)[Math.floor((files.length - 1) / 2)], s.last]
  const tW = Math.min(Math.floor((MAX_W - 4 * PAD) / 3), Math.round((380 * area[0]) / area[1]), area[0])
  const tH = Math.round((tW * area[1]) / area[0])
  const room = MAX_H - HEADER_H - 3 * PAD - tH - LABEL_H - 22
  const k = Math.min(1, (MAX_W - 2 * PAD) / mw, room / mh) // only ever shrink the map
  const dw = Math.max(2, Math.round(mw * k))
  const dh = Math.max(2, Math.round(mh * k))
  const pic = await sharp(changePicture(range, first, mw, mh), { raw: { width: mw, height: mh, channels: 3 } }).resize(dw, dh, { fit: "fill" }).raw().toBuffer()
  const width = Math.max(1100, Math.max(dw, 3 * tW + 2 * PAD) + 2 * PAD) // room for the text
  const height = HEADER_H + dh + PAD + 22 + tH + LABEL_H + 2 * PAD
  const toMap = (v) => (v * MS * dw) / mw
  const items = [{ buf: pic, w: dw, h: dh, x: PAD, y: HEADER_H }]
  const ty = HEADER_H + dh + PAD + 22
  const texts = header(
    title ?? `Change map · stretch ${s.id.slice(1)} · ${frameLabel(s.first, clip.pad)}–${frameLabel(s.last, clip.pad)} · ${clip.time(s.first).toFixed(3)}–${clip.time(s.last).toFixed(3)} s · ${s.kind}`,
    "Each pixel's change across the stretch, over its first frame dimmed: dark red a little, yellow/white a lot (under 8 levels not shown). Faint red on edges: compression flicker; a trail: the pointer."
  )
  const bufs = await pool(trio, 3, (f) => tile(f, area, tW, tH))
  trio.forEach((_, i) => {
    const x = PAD + i * (tW + PAD)
    items.push({ buf: bufs[i], w: tW, h: tH, x, y: ty })
    texts.push({ x: x + 2, y: ty + tH + 13, text: `${["first", "middle", "last"][i]} · ${clip.label(trioNums[i])}`, fill: clip.repeats.has(trioNums[i]) ? "#ff8a80" : "#e8e8e8" })
  })
  const box = (a, stroke, dash) => ({ x: PAD + toMap(a[2]), y: HEADER_H + toMap(a[3]), w: toMap(a[0]), h: toMap(a[1]), stroke, sw: 2, dash })
  const same = s.changeArea && s.changeArea.join() === area.join()
  const why = s.area ? "set in stretches.json" : same ? "what changed by > 40 levels, +16 px" : s.kind === "moving" ? "whole frame" : "the overview's area"
  const changed = s.changeArea ? (same ? "" : ` · dashed orange: what changed by > 40 levels, ${areaText(s.changeArea)}`) : " · nothing changed by > 40 levels"
  texts.push({ x: PAD, y: ty - 7, text: `Cyan box: ${areaText(area)} (clip px), ${why}${changed}. First, middle and last frames, cropped to the cyan box:`, mono: false, size: 12 })
  const rects = [box(area, "#00e5ff")]
  if (s.changeArea && !same) rects.push(box(s.changeArea, "#ffab40", "6 4"))
  await compose({ width, height, items, texts, rects, out })
}

// ---------- The timeline ----------

async function renderTimeline({ clip, act, stretches, moveMin, area, out }) {
  const width = MAX_W
  const inner = width - 2 * PAD - 60
  const x0 = PAD + 60
  const n = clip.frames.length
  const xOf = (i) => x0 + (i / n) * inner
  // Thumbnails across the top.
  const count = 10
  const thW = Math.floor((width - 2 * PAD - (count - 1) * PAD) / count)
  const thH = Math.min(180, Math.round((thW * area[1]) / area[0]))
  const thWfit = Math.round((thH * area[0]) / area[1])
  const picks = Array.from({ length: count }, (_, k) => clip.frames[Math.round((k * (n - 1)) / (count - 1))].n)
  const thumbs = await pool(picks, 5, (num) => tile(clip.index.get(num), area, thWfit, thH))
  const gy = HEADER_H + thH + LABEL_H + 20
  const gh = 220
  const height = gy + gh + 70
  const items = []
  const texts = header(
    `Timeline · ${clip.frames.length} frames · ${clip.time(clip.frames[0].n).toFixed(2)}–${clip.time(clip.frames.at(-1).n).toFixed(2)} s at ${clip.rate} fps`,
    `Bars: % of pixels changing per frame (grey: since the frame before; blue: across ±${act.L} frames, catches slow moves); dashed line: the "moving" threshold (${(moveMin * 100).toFixed(2)}%). Shaded: stretches (green moving, grey quiet). Red ticks: repeats.`
  )
  picks.forEach((num, k) => {
    const x = PAD + k * (thW + PAD) + Math.floor((thW - thWfit) / 2)
    items.push({ buf: thumbs[k], w: thWfit, h: thH, x, y: HEADER_H })
    texts.push({ x, y: HEADER_H + thH + 13, text: clip.label(num), size: 11 })
  })
  // Log scale: 0.01% at the bottom to 50% at the top.
  const yOf = (a) => gy + gh - (Math.max(0, Math.log10(Math.max(a, 1e-4) / 1e-4)) / Math.log10(0.5 / 1e-4)) * gh
  let svg = ""
  const idx = clip.frames.map((f) => f.n)
  stretches.forEach((s, k) => {
    const a = xOf(idx.indexOf(s.first))
    const b = xOf(idx.indexOf(s.last) + 1)
    svg += `<rect x="${a}" y="${gy}" width="${Math.max(1, b - a)}" height="${gh}" fill="${s.kind === "moving" ? (k % 2 ? "#1f4d2c" : "#2a6339") : k % 2 ? "#3a3a3a" : "#444"}"/>`
    if (b - a > 14) svg += `<text x="${(a + b) / 2}" y="${gy + 14}" font-family="Consolas, monospace" font-size="11" fill="#fff" text-anchor="middle">${s.id.slice(1)}</text>`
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
    const numbers = viewNumbers(v).filter((n) => clip.index.has(n) && piece.has(toPiece(n)))
    if (!numbers.length) {
      console.log(`  ${v.name}: skipped (the piece has no frames for ${frameLabel(v.first ?? v.list?.[0], clip.pad)}–${frameLabel(v.last ?? v.list?.at(-1), clip.pad)}; piece frame 1 = clip frame ${firstClip})`)
      continue
    }
    const files = await pairView({ clip, v, numbers, piece, toPiece, outDir, firstClip })
    for (const w of files) sheets.push({ file: path.relative(outDir, w.file).replaceAll("\\", "/"), group: v.name, view: v.name, kind: `pair-${v.kind}`, page: w.page, of: w.of, frames: w.frames })
    console.log(`  ${v.name}: ${files.length} sheet(s)`)
  }
  const batches = writeIndex(outDir, sheets, batchSize, { clip: path.relative(process.cwd(), m.framesDir).replaceAll("\\", "/"), piece: path.relative(process.cwd(), pieceDir).replaceAll("\\", "/"), pieceFirst: firstClip })
  console.log(`frames:sheets --piece → ${path.relative(process.cwd(), outDir)}: ${sheets.length} sheets`)
  printBatches(batches, outDir)
}

/** Clip over piece over difference, column by column, for one saved view. */
export async function pairRows({ refFiles, pieceFiles, labels, area, tileW, tileH, cols, nearest = false, boost = null, diff = true, frameSize = null, title, detail, out, maxH = MAX_H }) {
  const rowsPerBand = diff ? 3 : 2
  const bandH = rowsPerBand * (tileH + LABEL_H) + PAD
  const bandsPerPage = Math.max(1, Math.min(1e6, Math.floor((maxH - HEADER_H - PAD) / bandH)))
  const perPage = cols * bandsPerPage
  const pages = Math.ceil(refFiles.length / perPage)
  const written = []
  for (let p = 0; p < pages; p++) {
    const range = [p * perPage, Math.min(refFiles.length, (p + 1) * perPage)]
    const count = range[1] - range[0]
    const bands = Math.ceil(count / cols)
    const width = PAD + Math.min(cols, count) * (tileW + PAD)
    const height = (title ? HEADER_H : 0) + bands * bandH + PAD
    const items = []
    const texts = title ? header(`${title}${pages > 1 ? ` · page ${p + 1}/${pages}` : ""}`, detail) : []
    await pool(Array.from({ length: count }, (_, k) => range[0] + k), 6, async (i) => {
      const k = i - range[0]
      const x = PAD + (k % cols) * (tileW + PAD)
      const y = (title ? HEADER_H : 0) + Math.floor(k / cols) * bandH
      const a = await tile(refFiles[i], area, tileW, tileH, { nearest, boost })
      const b = await tile(pieceFiles[i], area, tileW, tileH, { nearest, boost, frameSize })
      items.push({ buf: a, w: tileW, h: tileH, x, y })
      items.push({ buf: b, w: tileW, h: tileH, x, y: y + tileH + LABEL_H })
      if (labels) {
        texts.push({ x: x + 2, y: y + tileH + 13, text: `clip ${labels[i][0]}`, size: 11 })
        texts.push({ x: x + 2, y: y + 2 * tileH + LABEL_H + 13, text: `piece ${labels[i][1]}`, size: 11, fill: "#9be7ff" })
      }
      if (diff) {
        const d = Buffer.alloc(a.length)
        for (let j = 0; j < a.length; j++) d[j] = Math.abs(a[j] - b[j])
        items.push({ buf: d, w: tileW, h: tileH, x, y: y + 2 * (tileH + LABEL_H) })
        if (labels) texts.push({ x: x + 2, y: y + 3 * tileH + 2 * LABEL_H + 13, text: "difference", size: 11, fill: "#ffcc80" })
      }
    })
    const file = pages > 1 ? out.replace(/\.png$/, `-p${String(p + 1).padStart(2, "0")}.png`) : out
    await compose({ width, height, items, texts, out: file })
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
    // The clip's change map beside the piece's, over the same frames and area.
    const MS = Math.min(1, 700 / Math.max(clip.W, clip.H))
    const mw = Math.round(clip.W * MS)
    const mh = Math.round(clip.H * MS)
    const a = await changeRange(refFiles, mw, mh)
    const b = await changeRange(pieceFiles, mw, mh)
    const k = Math.min(1, (MAX_W - 3 * PAD) / 2 / mw, (MAX_H - HEADER_H - LABEL_H - 2 * PAD) / mh)
    const dw = Math.round(mw * k)
    const dh = Math.round(mh * k)
    const pics = await Promise.all([a, b].map((r) => sharp(changePicture(r.range, r.first, mw, mh), { raw: { width: mw, height: mh, channels: 3 } }).resize(dw, dh, { fit: "fill" }).raw().toBuffer()))
    const file = path.join(outDir, `${v.name}.png`)
    const box = (x) => ({ x: x + (v.area[2] * MS * dw) / mw, y: HEADER_H + (v.area[3] * MS * dh) / mh, w: (v.area[0] * MS * dw) / mw, h: (v.area[1] * MS * dh) / mh, stroke: "#00e5ff", sw: 2 })
    await compose({
      width: 3 * PAD + 2 * dw,
      height: HEADER_H + dh + LABEL_H + 2 * PAD,
      items: [{ buf: pics[0], w: dw, h: dh, x: PAD, y: HEADER_H }, { buf: pics[1], w: dw, h: dh, x: 2 * PAD + dw, y: HEADER_H }],
      rects: [box(PAD), box(2 * PAD + dw)],
      texts: [
        ...header(`Change map, clip vs piece · ${span}`, `Same frames, same colours: dark red a little, yellow/white a lot. Piece frame 1 = clip frame ${firstClip}. Box: the view's area ${areaText(v.area)}.`),
        { x: PAD + 2, y: HEADER_H + dh + 13, text: "clip" },
        { x: 2 * PAD + dw + 2, y: HEADER_H + dh + 13, text: "piece", fill: "#9be7ff" },
      ],
      out: file,
    })
    return [{ file, page: 1, of: 1, frames: span }]
  }
  let g
  if (v.kind === "closeup") {
    const c = closeupGrid(v.area, v.zoom)
    g = { tileW: c.tileW, tileH: c.tileH, cols: c.cols, nearest: c.nearest, zoomNote: zoomText(c.zoom) }
  } else {
    const c = gridFor(v.area)
    g = { tileW: c.tileW, tileH: c.tileH, cols: c.cols, nearest: false, zoomNote: `tiles at ${(c.tileW / v.area[0]).toFixed(2)}×` }
  }
  const written = await pairRows({
    refFiles, pieceFiles, labels, area: v.area, ...g, boost: v.boost, frameSize: [clip.W, clip.H],
    title: `${v.name} · clip over piece over difference · ${span}`,
    detail: `area ${areaText(v.area)} (clip px) · ${g.zoomNote} · ${boostText(v.boost)} (same for both) · piece frame 1 = clip frame ${firstClip}`,
    out: path.join(outDir, `${v.name}.png`),
  })
  return written.map((w) => ({ ...w, frames: `${frameLabel(numbers[w.range[0]], clip.pad)}–${frameLabel(numbers[w.range[1] - 1], clip.pad)}` }))
}

