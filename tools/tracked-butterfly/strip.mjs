// A strip of crops from consecutive frames, zoomed, labelled: node strip.mjs <dir> <from> <to> <step> <x> <y> <w> <h> <zoom> <out> [cols]
import { framePath } from "./frame-path.mjs"
import { createRequire } from "node:module"
const req = createRequire("C:/Users/Jack/Documents/Code/ui-interaction-replicator/package.json")
const sharp = req("sharp")
const [dir, from, to, step, x, y, w, h, zoom, out, colsArg] = process.argv.slice(2)
const frames = []
for (let n = +from; n <= +to; n += +step) frames.push(n)
const Z = +zoom, W = +w * Z, H = +h * Z
const cols = +(colsArg || frames.length)
const rows = Math.ceil(frames.length / cols)
const comp = []
for (const [i, n] of frames.entries()) {
  const f = framePath(dir, n)
  const img = await sharp(f).extract({ left: +x, top: +y, width: +w, height: +h }).resize(W, H, { kernel: "nearest" }).png().toBuffer()
  const lab = Buffer.from(`<svg width="${W}" height="18"><rect width="60" height="18" fill="black"/><text x="3" y="14" font-size="14" fill="white" font-family="monospace">f${n}</text></svg>`)
  comp.push({ input: img, left: (i % cols) * (W + 4), top: Math.floor(i / cols) * (H + 4) })
  comp.push({ input: lab, left: (i % cols) * (W + 4), top: Math.floor(i / cols) * (H + 4) })
}
await sharp({ create: { width: cols * (W + 4), height: rows * (H + 4), channels: 3, background: "#333" } }).composite(comp).png().toFile(out)
console.log(out)
