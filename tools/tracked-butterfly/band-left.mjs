// Mean core colour and count of the cells a wave lights on the rendered half (luma up > 40 on a
// rest frame), plus the brightest 10%. node bandc.mjs <dir> <frame> <rest> [bodyx]
import { framePath } from "./frame-path.mjs"
import { createRequire } from "node:module"
const req = createRequire("C:/Users/Jack/Documents/Code/ui-interaction-replicator/package.json")
const sharp = req("sharp")
const [dir, n, rest, bx = "525"] = process.argv.slice(2)
const Y0 = 351.41, DY = 9.3986
const load = async (m) => sharp(framePath(dir, m)).raw().toBuffer({ resolveWithObject: true })
const A = await load(+n), B = await load(+rest)
const core = ({ data, info }, k, y) => { let s = [0, 0, 0]; for (const x of [7 * k + 3, 7 * k + 4]) for (let yy = y - 2; yy <= y + 2; yy++) { const i = (yy * info.width + x) * info.channels; s[0] += data[i]; s[1] += data[i + 1]; s[2] += data[i + 2] } return s.map((v) => v / 10) }
const glow = ({ data, info }, k, y) => { let s = 0; for (const x of [7 * k, 7 * k + 1, 7 * k + 6]) for (let yy = y - 2; yy <= y + 2; yy++) { const i = (yy * info.width + x) * info.channels; s += Math.max(data[i], data[i + 1], data[i + 2]) } return s / 15 }
const got = []
for (let j = 0; j < 55; j++) {
  const y = Math.round(Y0 + DY * j)
  for (let k = 25; k < Math.floor((+bx - 12) / 7); k++) {
    const a = core(A, k, y), b = core(B, k, y)
    const L = (c) => c[0] * 0.3 + c[1] * 0.55 + c[2] * 0.15
    if (L(a) - L(b) > 40) got.push({ a, g: glow(A, k, y) })
  }
}
const mean = (arr) => [0, 1, 2].map((q) => Math.round(arr.reduce((s, v) => s + v.a[q], 0) / Math.max(1, arr.length)))
got.sort((u, v) => v.a[0] + v.a[1] + v.a[2] - (u.a[0] + u.a[1] + u.a[2]))
console.log(`f${n}: ${got.length} cells, mean core ${mean(got)}, top 10% ${mean(got.slice(0, Math.ceil(got.length / 10)))}, glow ${Math.round(got.reduce((s, v) => s + v.g, 0) / Math.max(1, got.length))}`)

