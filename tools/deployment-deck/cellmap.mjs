// Reads every LED cell (3 × 3 px mean at its centre) from full-resolution bar crops.
// The grid's columns are fixed (clip px: from 823.85 every 8.855, 180 of them, fitted
// by cells.mjs on a whole frame); its rows (every 8.875, 16) are re-found in each crop,
// since the deck re-centres vertically as rows are added.
// node tools/deployment-deck/cellmap.mjs <dir of crops> <crop left> <crop top> <out.json> [min y] [max y]
import sharp from "sharp"
import { readdirSync, writeFileSync } from "fs"
import path from "path"
const [dir, offX, offY, out, minY, maxY] = process.argv.slice(2)
// optional: the first row's centre lies between minY and maxY (clip px)
const ox = Number(offX), oy = Number(offY)
const col = { first: 823.85, pitch: 8.855, count: 180 }
const rowPitch = 8.875, rowCount = 16
const frames = []
for (const f of readdirSync(dir).filter((f) => f.endsWith(".png")).sort()) {
  const { data, info } = await sharp(path.join(dir, f)).raw().toBuffer({ resolveWithObject: true })
  const W = info.width, H = info.height, ch = info.channels
  const lum = (x, y) => { const i = (y * W + x) * ch; return 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2] }
  // Row profile over the cell columns, box-smoothed over 5 px.
  const prof = []
  for (let y = 0; y < H; y++) { let s = 0; for (let c = 0; c < 170; c += 3) s += lum(Math.round(col.first + c * col.pitch - ox), y); prof.push(s) }
  const sm = prof.map((_, i) => { let t = 0, n = 0; for (let k = -2; k <= 2; k++) if (prof[i + k] !== undefined) { t += prof[i + k]; n++ } return t / n })
  // The 16-row comb with the highest mean; the well's border rows sit outside it.
  let best = null
  const lo = minY ? Number(minY) - oy : 3, hi = maxY ? Number(maxY) - oy : H - 3 - 15 * rowPitch
  for (let y0 = lo; y0 <= hi; y0 += 0.25) {
    let s = 0
    for (let r = 0; r < rowCount; r++) { const y = y0 + r * rowPitch, i = Math.floor(y), fr = y - i; s += sm[i] * (1 - fr) + sm[i + 1] * fr }
    // gaps between rows should be dark: subtract the mid-gap values
    for (let r = 0; r < rowCount - 1; r++) { const y = Math.round(y0 + (r + 0.5) * rowPitch); s -= sm[y] }
    if (!best || s > best.s) best = { y0, s }
  }
  const cells = []
  for (let r = 0; r < rowCount; r++) {
    const row = []
    for (let c = 0; c < col.count; c++) {
      const x = Math.round(col.first + c * col.pitch - ox), y = Math.round(best.y0 + r * rowPitch)
      const s = [0, 0, 0]
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const i = ((y + dy) * W + x + dx) * ch; s[0] += data[i]; s[1] += data[i + 1]; s[2] += data[i + 2] }
      row.push(s.map((v) => Math.round(v / 9)))
    }
    cells.push(row)
  }
  frames.push({ f, rowTop: +(best.y0 + oy).toFixed(2), cells })
}
writeFileSync(out, JSON.stringify({ col, rowPitch, frames }))
console.log(frames.length, "frames; first row (clip px):", [...new Set(frames.map((f) => f.rowTop))].slice(0, 6).join(" "))
