// The average cell: mean brightness (max channel) by pixel offset inside the 7 × 9.45 cell, over a region.
import { createRequire } from "node:module"
const req = createRequire("C:/Users/Jack/Documents/Code/ui-interaction-replicator/package.json")
const sharp = req("sharp")
const [file, x0, y0, x1, y1] = process.argv.slice(2)
const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true })
const S = Array.from({ length: 10 }, () => Array(7).fill(0)), C = Array.from({ length: 10 }, () => Array(7).fill(0))
for (let y = +y0; y < +y1; y++) for (let x = +x0; x < +x1; x++) {
  const i = (y * info.width + x) * info.channels
  const v = Math.max(data[i], data[i + 1], data[i + 2])
  const dx = x % 7
  const fy = (y + 0.5 - 351.41) / 9.3986
  const dy = Math.floor((fy - Math.round(fy)) * 9.3986 + 5) // 0..9, 5 = row centre
  if (dy < 0 || dy > 9) continue
  S[dy][dx] += v; C[dy][dx]++
}
for (let r = 0; r < 10; r++) console.log(String(r - 5).padStart(3), S[r].map((s, i) => String(Math.round(s / Math.max(1, C[r][i]))).padStart(5)).join(""))
