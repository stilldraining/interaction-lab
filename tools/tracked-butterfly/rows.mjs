// Each cell row's centre (centroid of core brightness over the row's span), then a straight-line fit.
import { createRequire } from "node:module"
const req = createRequire("C:/Users/Jack/Documents/Code/ui-interaction-replicator/package.json")
const sharp = req("sharp")
const [file, x0 = "560", x1 = "880", y0 = "330", y1 = "840"] = process.argv.slice(2)
const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true })
const v = []
for (let y = 0; y < info.height; y++) {
  let s = 0
  if (y >= +y0 && y < +y1) for (let x = +x0; x < +x1; x++) if (x % 7 === 3 || x % 7 === 4) { const i = (y * info.width + x) * info.channels; s += Math.max(data[i], data[i + 1], data[i + 2]) }
  v.push(s)
}
// gaps = local minima; a row = between two minima; centre = centroid above the row's min level
const minima = []
for (let y = +y0 + 2; y < +y1 - 2; y++) if (v[y] <= v[y - 1] && v[y] <= v[y + 1] && v[y] < Math.min(v[y - 3] ?? 1e12, v[y + 3] ?? 1e12)) minima.push(y)
const centres = []
for (let i = 1; i < minima.length; i++) {
  const a = minima[i - 1], b = minima[i]
  if (b - a < 6) continue
  const base = Math.max(v[a], v[b])
  let s = 0, w = 0
  for (let y = a; y <= b; y++) { const q = Math.max(0, v[y] - base); s += q * (y + 0.5); w += q }
  if (w > 0) centres.push(s / w)
}
const n = centres.length
const xs = centres.map((_, i) => i)
const mx = xs.reduce((a, b) => a + b) / n, my = centres.reduce((a, b) => a + b) / n
const p = xs.reduce((s, x, i) => s + (x - mx) * (centres[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0)
const c0 = my - p * mx
console.log("rows", n, "pitch", p.toFixed(4), "first", c0.toFixed(2))
console.log(centres.map((c, i) => `${c.toFixed(1)}(${(c - (c0 + p * i)).toFixed(1)})`).join(" "))
