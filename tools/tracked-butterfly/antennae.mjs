// The antennae's tips, frame by frame: the x of each tip (pale pixels in rows 350–410) and their
// midpoint, which moves with the drift. node tools/tracked-butterfly/antennae.mjs <dir> from to [step]
import { createRequire } from "node:module"
import { framePath } from "./frame-path.mjs"
const req = createRequire("C:/Users/Jack/Documents/Code/ui-interaction-replicator/package.json")
const sharp = req("sharp")
const [dir, from, to, step = "1"] = process.argv.slice(2)
const out = []
for (let n = +from; n <= +to; n += +step) {
  const { data, info } = await sharp(framePath(dir, n)).raw().toBuffer({ resolveWithObject: true })
  const tips = [[0, 0, 0], [0, 0, 0]]
  for (let y = 345; y < 412; y++)
    for (let x = 420; x < 680; x++) {
      const i = (y * info.width + x) * info.channels
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]]
      if (r > 150 && g > 150 && b > 170 && Math.max(r, g, b) - Math.min(r, g, b) < 70) {
        const t = tips[x < 540 + (out.length ? out.at(-1)[2] - 540 : 0) ? 0 : 1]
        t[0] += x * r; t[1] += y * r; t[2] += r
      }
    }
  const xs = tips.map((t) => (t[2] ? t[0] / t[2] : NaN))
  out.push([n, xs, (xs[0] + xs[1]) / 2])
}
console.log(out.map(([n, , m]) => `${n}:${m.toFixed(1)}`).join(" "))
