// Review sheets for the green dot terrain: the clip (left) beside the piece (right), frame for
// frame, labelled, for each stretch the reviewer must see. Optional crop, zoom (nearest
// neighbour, so dots stay crisp) and a fixed contrast boost for dark areas.
//
//   node tools/green-dot-terrain/gate-sheets.mjs <clip frames dir> <piece frames dir> <out dir>
//
// Clip frames: reference/x-dakshpixelup-2122713964056637514/frames/media-1 (frames:ref, which
// decodes as a browser does). Frames are found by the number in their names, any padding.
import fs from "node:fs"
import path from "node:path"

import sharp from "sharp"

import { frameIndex } from "../../scripts/frame-files.mjs"

const [clipDir, pieceDir, outDir] = process.argv.slice(2)
if (!outDir) {
  console.error("usage: node tools/green-dot-terrain/gate-sheets.mjs <clip frames> <piece frames> <out dir>")
  process.exit(1)
}
fs.mkdirSync(outDir, { recursive: true })
const clipFrames = frameIndex(clipDir)
const pieceFrames = frameIndex(pieceDir)

const full = { x: 0, y: 0, w: 1080, h: 1350 }
// name, frames, crop, scale, boost (gain about the ground level; 1 = none)
const views = [
  ["01-rest-start", [10, 19, 28], full, 0.42, 1],
  ["02-rest-late", [320, 331, 350], full, 0.42, 1],
  ["03-ring1-arrives", [41, 44, 47], full, 0.42, 1],
  ["04-ring1-grows-peak", [55, 63, 70], full, 0.42, 1],
  ["05-ring1-breakup-drains", [80, 88, 96], full, 0.42, 1],
  ["06-ring2", [139, 150, 165], full, 0.42, 1],
  ["07-ring3", [227, 240, 255], full, 0.42, 1],
  ["08-coast-zoom", [19, 70], { x: 300, y: 420, w: 360, h: 300 }, 1.6, 1],
  ["09-small-dots-zoom", [19, 331], { x: 600, y: 900, w: 360, h: 300 }, 1.6, 1],
  ["10-ring-edge-zoom", [63, 75], { x: 640, y: 700, w: 360, h: 300 }, 1.6, 1],
  ["11-afterglow-zoom", [78, 86], { x: 200, y: 250, w: 360, h: 300 }, 1.6, 1],
  ["12-dark-boosted-interior", [19, 200], { x: 100, y: 900, w: 360, h: 300 }, 1.6, 3],
  ["13-dark-boosted-water", [19], { x: 380, y: 480, w: 360, h: 300 }, 1.6, 4],
]

const label = (text, w) =>
  Buffer.from(`<svg width="${w}" height="26"><rect width="100%" height="100%" fill="#fff"/><text x="6" y="18" font-family="Arial" font-size="15" fill="#000">${text}</text></svg>`)

const tile = async (file, c, k, boost) => {
  let img = sharp(file).removeAlpha().extract({ left: c.x, top: c.y, width: c.w, height: c.h })
  if (boost !== 1) img = img.linear(boost, -(boost - 1) * 10)
  return img.resize(Math.round(c.w * k), Math.round(c.h * k), { kernel: k >= 1 ? "nearest" : "lanczos3" }).png().toBuffer()
}

for (const [name, frames, c, k, boost] of views) {
  const W = Math.round(c.w * k)
  const H = Math.round(c.h * k)
  const rowH = H + 26 + 8
  const parts = []
  for (const [r, f] of frames.entries()) {
    const top = r * rowH
    parts.push({ input: label(`clip f${f} (${(f / 60).toFixed(3)} s)${boost !== 1 ? `, boost ×${boost}` : ""}`, W), left: 0, top })
    parts.push({ input: label(`piece f${f}${boost !== 1 ? `, boost ×${boost}` : ""}`, W), left: W + 12, top })
    parts.push({ input: await tile(clipFrames.get(f), c, k, boost), left: 0, top: top + 26 })
    parts.push({ input: await tile(pieceFrames.get(f), c, k, boost), left: W + 12, top: top + 26 })
  }
  await sharp({ create: { width: W * 2 + 12, height: rowH * frames.length, channels: 3, background: "#fff" } })
    .composite(parts)
    .png()
    .toFile(path.join(outDir, `${name}.png`))
  console.log(name)
}
