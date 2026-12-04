// Clip over piece for a list of frames, cropped: node pair.mjs <clipDir> <pieceDir> <frames,comma> <x> <y> <w> <h> <zoom> <out>
import { framePath } from "./frame-path.mjs"
import { createRequire } from "node:module"
const req = createRequire("C:/Users/Jack/Documents/Code/ui-interaction-replicator/package.json")
const sharp = req("sharp")
const [A, B, list, x, y, w, h, zoom, out] = process.argv.slice(2)
const frames = list.split(",").map(Number)
const Z = +zoom, W = Math.round(+w * Z), H = Math.round(+h * Z)
const comp = []
for (const [c, n] of frames.entries())
  for (const [r, dir] of [A, B].entries()) {
    const img = await sharp(framePath(dir, n)).extract({ left: +x, top: +y, width: +w, height: +h }).resize(W, H).png().toBuffer()
    const lab = Buffer.from(`<svg width="120" height="18"><rect width="120" height="18" fill="black"/><text x="3" y="14" font-size="13" fill="white" font-family="monospace">${r ? "ours" : "clip"} f${n}</text></svg>`)
    comp.push({ input: img, left: c * (W + 4), top: r * (H + 4) }, { input: lab, left: c * (W + 4), top: r * (H + 4) })
  }
await sharp({ create: { width: frames.length * (W + 4), height: 2 * (H + 4), channels: 3, background: "#333" } }).composite(comp).png().toFile(out)
console.log(out)
