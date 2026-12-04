// The wave's front on each side of the body, frame by frame: the 95th-percentile distance from
// the click of the cells lit by the wave (whitish-lavender or pink on the rendered half, pink or
// cyan on the scan), and the body's brightness. node front.mjs <dir> <from> <to> <cx> <cy> <bodyx>
import { framePath } from "./frame-path.mjs"
import { createRequire } from "node:module"
const req = createRequire("C:/Users/Jack/Documents/Code/ui-interaction-replicator/package.json")
const sharp = req("sharp")
const [dir, from, to, cx, cy, bx = "539"] = process.argv.slice(2)
const Y0 = 351.41, DY = 9.3986
for (let n = +from; n <= +to; n++) {
  const { data, info } = await sharp(framePath(dir, n)).raw().toBuffer({ resolveWithObject: true })
  const L = [], R = []
  let body = 0, bn = 0
  for (let j = 0; j < 55; j++) {
    const y = Math.round(Y0 + DY * j)
    for (let k = 25; k < 132; k++) {
      let s = [0, 0, 0]
      for (const x of [7 * k + 3, 7 * k + 4]) for (let yy = y - 2; yy <= y + 2; yy++) { const i = (yy * info.width + x) * info.channels; s[0] += data[i]; s[1] += data[i + 1]; s[2] += data[i + 2] }
      const [r, g, b] = s.map((v) => v / 10)
      const x = 7 * k + 3.5
      const d = Math.hypot(x - +cx, y - +cy)
      if (Math.abs(x - (+bx)) < 10 && y > 500 && y < 690) { body += Math.max(r, g, b); bn++ ; continue }
      if (x > +bx + 10) { if ((g > 165 && r > 150) || (r > 200 && b > 180 && g < 150)) R.push(d) }
      else if (x < +bx - 10) { if ((r > 170 && b > 150) || (g > 180 && b > 180 && r < 140)) L.push(d) }
    }
  }
  const q = (a, p) => (a.length ? Math.round(a.sort((u, v) => u - v)[Math.floor((a.length - 1) * p)]) : "-")
  console.log(`f${n}  left n=${String(L.length).padStart(3)} p95 ${String(q(L, 0.95)).padStart(4)}  right n=${String(R.length).padStart(3)} p5 ${String(q(R, 0.05)).padStart(4)} p50 ${String(q(R, 0.5)).padStart(4)} p95 ${String(q(R, 0.95)).padStart(4)}  body ${Math.round(body / Math.max(1, bn))}`)
}
