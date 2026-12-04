// Where do the scan's mint sparkles go next? For lit mint cells at frame n, count lit cells at
// (k+dk, j+dj) at frame n+lag that weren't lit at n. Negative dk = away from the body (outward).
import { framePath } from "./frame-path.mjs"
import { createRequire } from "node:module"
const req = createRequire("C:/Users/Jack/Documents/Code/ui-interaction-replicator/package.json")
const sharp = req("sharp")
const dir = process.argv[2]
const ranges = JSON.parse(process.argv[3]) // [[from,to],...]
const lag = +(process.argv[4] || 1)
const lit = new Map()
async function frame(n) {
  if (lit.has(n)) return lit.get(n)
  const { data, info } = await sharp(framePath(dir, n)).raw().toBuffer({ resolveWithObject: true })
  const s = new Set()
  for (let j = -2; j < 54; j++) {
    const y = Math.round(351.41 + 9.3986 * j)
    if (y < 3 || y > 1075) continue
    for (let k = 25; k <= 74; k++) {
      let g = 0, b = 0, r = 0, c = 0
      for (const x of [7 * k + 3, 7 * k + 4]) for (let yy = y - 2; yy <= y + 2; yy++) {
        const i = (yy * info.width + x) * info.channels
        r += data[i]; g += data[i + 1]; b += data[i + 2]; c++
      }
      g /= c; b /= c; r /= c
      if (g > 110 && g - b > 12 && g - r > 30) s.add(k * 100 + j + 10)
    }
  }
  lit.set(n, s)
  return s
}
const cnt = {}
let total = 0, born = 0
const life = []
for (const [a, b] of ranges)
  for (let n = a; n + lag <= b; n++) {
    const A = await frame(n), B = await frame(n + lag)
    total += A.size
    for (const key of B) if (!A.has(key)) born++
    for (const key of A) { const jj = (key % 100) - 10; if (process.env.J && (process.env.J === "fore" ? jj >= 19 : jj < 19)) continue;
      const k = Math.floor(key / 100), j = (key % 100) - 10
      for (let dk = -3; dk <= 3; dk++) for (let dj = -2; dj <= 2; dj++) {
        const q = (k + dk) * 100 + j + dj + 10
        if (B.has(q) && !A.has(q)) cnt[`${dk},${dj}`] = (cnt[`${dk},${dj}`] || 0) + 1
      }
      if (!B.has(key)) life.push(1)
    }
  }
console.log("lit cell-frames", total, "newly lit", born)
console.log("dj\\dk " + [-3, -2, -1, 0, 1, 2, 3].map((v) => String(v).padStart(6)).join(""))
for (let dj = -2; dj <= 2; dj++) console.log(String(dj).padStart(5) + " " + [-3, -2, -1, 0, 1, 2, 3].map((dk) => String(cnt[`${dk},${dj}`] || 0).padStart(6)).join(""))
// how long cells stay lit: run lengths
const runs = []
for (const [a, b] of ranges) {
  const open = new Map()
  for (let n = a; n <= b; n++) {
    const S = await frame(n)
    for (const key of S) if (!open.has(key)) open.set(key, n)
    for (const [key, s] of [...open]) if (!S.has(key)) { runs.push(n - s); open.delete(key) }
  }
}
const h = {}
for (const r of runs) h[Math.min(r, 20)] = (h[Math.min(r, 20)] || 0) + 1
console.log("run lengths", JSON.stringify(h))
console.log("mean lit per frame", (total / ranges.reduce((s, [a, b]) => s + b - a + 1 - lag, 0)).toFixed(1))

